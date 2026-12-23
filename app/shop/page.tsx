import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories } from "@/data/categories";
import { getProducts, toCard } from "@/lib/catalog";
import { itemListSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shop Handmade Jewellery Online in India",
  description: "Browse all AHandstone jewellery. Filter handmade bracelets, pendants, earrings, rings and rakhis by stone, metal and price.",
  path: "/shop",
});

export default function ShopPage() {
  const products = getProducts();
  return (
    <>
      <Breadcrumbs items={[{ name: "Shop", path: "/shop" }]} />
      <PageHeader title="Shop Handmade Jewellery">
        <p>Natural stones set in brass, copper and silver, each piece shaped by hand. Start with a category or filter by the stone you love.</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {categories.map((c) => (
            <li key={c.slug}><Link href={`/shop/${c.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-teal px-4 text-base text-teal transition-colors hover:bg-teal hover:text-cream">{c.name}</Link></li>
          ))}
        </ul>
      </PageHeader>
      <ShopBrowser products={products.map(toCard)} />
      <JsonLd data={itemListSchema(products, "/shop")} />
    </>
  );
}
