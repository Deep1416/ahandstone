import { Suspense } from "react";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { SearchResults } from "@/components/shop/SearchResults";
import { PageHeader } from "@/components/ui/PageHeader";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Search", description: "Search handmade jewellery and journal articles at AHandstone.", path: "/search", noindex: true });

const index = articles.map((a) => ({ slug: a.slug, title: a.title, text: `${a.title} ${a.topic} ${a.excerpt}`.toLowerCase() }));

export default function SearchPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Search", path: "/search" }]} />
      <PageHeader title="Search" />
      <div className="wrap pb-20"><Suspense fallback={<ProductGridSkeleton />}><SearchResults articles={index} /></Suspense></div>
    </>
  );
}
