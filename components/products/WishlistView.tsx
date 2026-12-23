"use client";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCatalog } from "@/context/CatalogProvider";
import { useWishlist } from "@/context/wishlist-store";
import { useHydrated } from "@/hooks/useHydrated";
import { ProductGrid, ProductGridSkeleton } from "./ProductGrid";

export function WishlistView() {
  const slugs = useWishlist((s) => s.slugs);
  const catalog = useCatalog();
  if (!useHydrated()) return <ProductGridSkeleton />;
  const items = slugs.flatMap((s) => catalog[s] ?? []);
  if (!items.length) {
    return <EmptyState title="Nothing saved yet" text="Tap the heart on any piece and it will wait for you here, on this device."><ButtonLink href="/shop">Find something to love</ButtonLink></EmptyState>;
  }
  return (
    <>
      <p className="mb-5 text-brown-deep">{items.length} saved {items.length === 1 ? "piece" : "pieces"}</p>
      <ProductGrid products={items} eagerCount={4} headingLevel="h2" />
    </>
  );
}
