"use client";
import { ShoppingBag } from "lucide-react";
import { useAddToCart } from "@/hooks/useAddToCart";
import type { ProductCardData } from "@/types";

export function QuickAdd({ product }: { product: ProductCardData }) {
  const add = useAddToCart();
  if (product.stock === 0) return null;
  return (
    <button
      type="button"
      onClick={() => add(product, 1)}
      aria-label={`Add ${product.name} to cart`}
      className="on-teal absolute bottom-2 right-2 z-10 flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-teal px-3 text-cream shadow-card transition-colors hover:bg-teal-deep sm:bottom-3 sm:right-3 sm:px-4"
    >
      <ShoppingBag className="size-[1.15rem]" />
      <span className="hidden text-[0.95rem] font-medium sm:inline">Add</span>
    </button>
  );
}
