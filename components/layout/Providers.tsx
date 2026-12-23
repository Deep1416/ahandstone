"use client";
import { LazyMotion, MotionConfig } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { useCart } from "@/context/cart-store";
import { CatalogProvider } from "@/context/CatalogProvider";
import { useWishlist } from "@/context/wishlist-store";
import type { ProductCardData } from "@/types";

const loadFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function Providers({ catalog, children }: { catalog: Record<string, ProductCardData>; children: ReactNode }) {
  // Keep cart and wishlist in step when the shop is open in more than one tab.
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (e.key === "ahandstone-cart") void useCart.persist.rehydrate();
      if (e.key === "ahandstone-wishlist") void useWishlist.persist.rehydrate();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <CatalogProvider catalog={catalog}>{children}</CatalogProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
