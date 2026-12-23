"use client";
import { useEffect } from "react";
import { useCatalog } from "@/context/CatalogProvider";
import { useRecentlyViewed } from "@/context/recent-store";
import { useHydrated } from "@/hooks/useHydrated";
import { ProductGrid } from "./ProductGrid";

/** Records this visit, then lists the other pieces seen on this device. */
export function RecentlyViewed({ current }: { current?: string }) {
  const { slugs, visit } = useRecentlyViewed();
  const catalog = useCatalog();
  const hydrated = useHydrated();
  useEffect(() => {
    if (current) visit(current);
  }, [current, visit]);

  const items = hydrated ? slugs.filter((s) => s !== current).flatMap((s) => catalog[s] ?? []).slice(0, 4) : [];
  if (!items.length) return null;
  return (
    <section className="wrap pb-16 sm:pb-24" aria-labelledby="recent-heading">
      <h2 id="recent-heading" className="mb-6 text-3xl sm:text-4xl">Recently viewed</h2>
      <ProductGrid products={items} />
    </section>
  );
}
