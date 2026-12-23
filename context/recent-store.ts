"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentState {
  slugs: string[];
  visit: (slug: string) => void;
}

export const useRecentlyViewed = create<RecentState>()(
  persist(
    (set) => ({
      slugs: [],
      visit: (slug) => set((s) => ({ slugs: [slug, ...s.slugs.filter((x) => x !== slug)].slice(0, 8) })),
    }),
    { name: "ahandstone-recent", version: 1 },
  ),
);
