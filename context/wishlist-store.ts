"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  slugs: string[];
  /** Returns true when the piece was added, false when removed. */
  toggle: (slug: string) => boolean;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) => {
        const adding = !get().slugs.includes(slug);
        set((s) => ({ slugs: adding ? [...s.slugs, slug] : s.slugs.filter((x) => x !== slug) }));
        return adding;
      },
    }),
    { name: "ahandstone-wishlist", version: 1 },
  ),
);
