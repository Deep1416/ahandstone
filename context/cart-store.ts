"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartLine } from "@/types";

interface CartState {
  lines: CartLine[];
  /** Adds up to `stock` units. Returns how many were actually added. */
  add: (slug: string, quantity: number, stock: number) => number;
  setQuantity: (slug: string, quantity: number, stock: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      add: (slug, quantity, stock) => {
        const current = get().lines.find((l) => l.slug === slug)?.quantity ?? 0;
        const next = Math.min(current + quantity, stock);
        if (next > current) {
          set((s) => ({
            lines: current
              ? s.lines.map((l) => (l.slug === slug ? { ...l, quantity: next } : l))
              : [...s.lines, { slug, quantity: next }],
          }));
        }
        return next - current;
      },
      setQuantity: (slug, quantity, stock) =>
        set((s) => ({
          lines: s.lines.map((l) => (l.slug === slug ? { ...l, quantity: Math.max(1, Math.min(quantity, stock)) } : l)),
        })),
      remove: (slug) => set((s) => ({ lines: s.lines.filter((l) => l.slug !== slug) })),
      clear: () => set({ lines: [] }),
    }),
    { name: "ahandstone-cart", version: 1 },
  ),
);
