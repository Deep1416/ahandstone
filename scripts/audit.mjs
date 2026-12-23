/**
 * Crawls a running build and checks the SEO basics. Usage: npm start, then npm run audit
 * Covers status codes, titles, descriptions, canonicals, social tags, headings, alt text, JSON-LD, internal links, images, sitemap, robots and redirects.
 */
const base = process.argv[2] ?? "http://localhost:3000";
const problems = [];
const note = (page, message) => problems.push(`${page}  ${message}`);
const decode = (s = "") => s.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const noindexPages = ["/cart", "/checkout", "/wishlist", "/search", "/account"];

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const queue = [...new Set([...listed, ...noindexPages])];
const seen = new Set(queue);
const pages = new Map();
const images = new Set();

async function visit(path) {
  const res = await fetch(base + path, { redirect: "manual" });
  if (res.status !== 200) return note(path, `status ${res.status}`);
  const html = await res.text();
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "");
  const tag = (re) => decode(html.match(re)?.[1]);
  const meta = (key) => tag(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`));
  const info = { title: tag(/<title>([^<]*)<\/title>/), description: meta("description"), canonical: tag(/<link rel="canonical" href="([^"]*)"/) };
  pages.set(path, info);

  if (info.title.length < 10 || info.title.length > 65) note(path, `title length ${info.title.length}`);
  if (!noindexPages.includes(path) && (info.description.length < 70 || info.description.length > 165)) note(path, `description length ${info.description.length}`);
  if (new URL(info.canonical).pathname !== path) note(path, `canonical is ${info.canonical}`);
  for (const key of ["og:title", "og:description", "og:image", "og:url", "twitter:card", "twitter:image"]) if (!meta(key)) note(path, `missing ${key}`);
  if (meta("robots").includes("noindex") !== noindexPages.includes(path)) note(path, `unexpected robots "${meta("robots")}"`);

  const headings = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (headings.filter((h) => h === 1).length !== 1) note(path, `${headings.filter((h) => h === 1).length} h1 elements`);
  const main = body.slice(body.indexOf("<main"), body.indexOf("</main>"));
  const order = [...main.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  order.forEach((h, i) => i && h - order[i - 1] > 1 && note(path, `heading jumps h${order[i - 1]} to h${h}`));

  for (const [img] of body.matchAll(/<img[^>]*>/g)) {
    if (!/\salt="/.test(img)) note(path, "image without alt");
    const src = decode(img.match(/\ssrc="([^"]*)"/)?.[1]);
    if (src) images.add(src);
  }
  const og = meta("og:image");
  if (og) images.add(new URL(og).pathname);

  const types = [];
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(json);
      types.push(...[data["@type"]].flat());
      if (/aggregateRating|"Review"/.test(json)) note(path, "schema contains ratings");
      if (data["@type"] === "Product") {
        const shown = body.replace(/<!-- -->/g, "").includes(`₹${data.offers.price.toLocaleString("en-IN")}`);
        if (!shown) note(path, `schema price ${data.offers.price} not shown on page`);
        for (const k of ["name", "image", "description", "sku", "brand"]) if (!data[k]?.length && !data[k]?.name) note(path, `Product.${k} missing`);
      }
    } catch { note(path, "invalid JSON-LD"); }
  }
  const expected = path.startsWith("/product/") ? "Product" : /^\/journal\/./.test(path) ? "BlogPosting" : path === "/faq" ? "FAQPage" : "WebSite";
  for (const t of ["Organization", "OnlineStore", "WebSite", expected, ...(path === "/" ? [] : ["BreadcrumbList"])]) if (!types.includes(t)) note(path, `missing ${t} schema`);

  for (const [, href] of html.matchAll(/<a[^>]*\shref="(\/[^"#?]*)/g)) {
    if (!seen.has(href)) { seen.add(href); queue.push(href); if (!listed.includes(href)) note(path, `links to ${href}, which is not in the sitemap`); }
  }
}

while (queue.length) await Promise.all(queue.splice(0, 8).map(visit));

for (const field of ["title", "description", "canonical"]) {
  const groups = Map.groupBy([...pages], ([, info]) => info[field]);
  for (const [value, list] of groups) if (list.length > 1) note(list.map(([p]) => p).join(", "), `duplicate ${field}: ${value}`);
}
const imageList = [...images];
while (imageList.length) await Promise.all(imageList.splice(0, 6).map(async (src) => {
  const res = await fetch(new URL(src, base));
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) note(src, `image status ${res.status}`);
}));
for (const [from, to] of [["/blog", "/journal"], ["/products/teal-river-pendant", "/product/teal-river-pendant"], ["/category/rings", "/shop/rings"], ["/privacy", "/privacy-policy"]]) {
  const res = await fetch(base + from, { redirect: "manual" });
  if (res.status !== 308 || new URL(res.headers.get("location"), base).pathname !== to) note(from, "redirect failed");
}
for (const path of ["/nope", "/shop/nope", "/product/nope", "/journal/nope"]) if ((await fetch(base + path)).status !== 404) note(path, "should be 404");
const robots = await (await fetch(`${base}/robots.txt`)).text();
if (!/Sitemap: .+\/sitemap\.xml/.test(robots)) note("/robots.txt", "no sitemap line");

console.log(`${pages.size} pages, ${listed.length} in sitemap, ${images.size} images checked`);
console.log(problems.length ? problems.join("\n") : "No problems found");
process.exit(problems.length ? 1 : 0);
