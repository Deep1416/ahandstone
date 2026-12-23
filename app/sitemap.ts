import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { getProducts } from "@/lib/catalog";
import { policies } from "@/data/policies";
import { absoluteUrl } from "@/lib/seo";

/** Built from the data files, so new products and articles appear automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  const newest = getProducts().map((p) => p.addedAt).sort().at(-1);
  return [
    { url: absoluteUrl("/"), lastModified: newest },
    { url: absoluteUrl("/shop"), lastModified: newest },
    ...categories.map((c) => ({ url: absoluteUrl(`/shop/${c.slug}`), images: [absoluteUrl(c.image.src)] })),
    ...getProducts().map((p) => ({ url: absoluteUrl(`/product/${p.slug}`), lastModified: p.addedAt, images: p.images.map((i) => absoluteUrl(i.src)) })),
    { url: absoluteUrl("/journal"), lastModified: articles[0].publishedAt },
    ...articles.map((a) => ({ url: absoluteUrl(`/journal/${a.slug}`), lastModified: a.publishedAt, images: [absoluteUrl(a.image.src)] })),
    ...["/about", "/contact", "/faq", ...Object.values(policies).map((p) => p.path)].map((path) => ({ url: absoluteUrl(path) })),
  ];
}
