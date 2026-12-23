"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/products/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { ButtonLink } from "@/components/ui/Button";
import { useCatalog } from "@/context/CatalogProvider";
import { searchProducts } from "@/lib/filters";
import { SearchBar } from "./SearchBar";

export function SearchResults({ articles }: { articles: { slug: string; title: string; text: string }[] }) {
  const query = (useSearchParams().get("q") ?? "").trim();
  const all = Object.values(useCatalog());
  const results = query ? searchProducts(all, query) : [];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const reading = query ? articles.filter((a) => words.every((w) => a.text.includes(w))) : [];

  return (
    <>
      <SearchBar key={query} defaultValue={query} plain className="mb-8 max-w-2xl" />
      {!query ? (
        <p>Type a stone, a metal or a kind of jewellery to begin.</p>
      ) : results.length ? (
        <>
          <p aria-live="polite" className="mb-5 text-brown-deep">{results.length} {results.length === 1 ? "result" : "results"} for “{query}”</p>
          <ProductGrid products={results} eagerCount={4} headingLevel="h2" />
        </>
      ) : (
        <EmptyState title={`No pieces match “${query}”`} text="Check the spelling, or try something broader like lapis, pearl or ring."><ButtonLink href="/shop">Browse everything</ButtonLink></EmptyState>
      )}
      {reading.length > 0 && (
        <section className="mt-14" aria-labelledby="reading-results">
          <h2 id="reading-results" className="text-3xl">From the journal</h2>
          <ul className="mt-2">{reading.map((a) => <li key={a.slug}><Link href={`/journal/${a.slug}`} className="link inline-flex min-h-11 items-center">{a.title}</Link></li>)}</ul>
        </section>
      )}
    </>
  );
}
