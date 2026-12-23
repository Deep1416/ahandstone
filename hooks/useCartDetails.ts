"use client";
import { useMemo } from "react";
import { useCart } from "@/context/cart-store";
import { useCatalog } from "@/context/CatalogProvider";
import { cartTotals, resolveCart } from "@/lib/cart";

export function useCartDetails() {
  const lines = useCart((s) => s.lines);
  const catalog = useCatalog();
  return useMemo(() => {
    const items = resolveCart(lines, catalog);
    return { items, count: items.reduce((n, i) => n + i.quantity, 0), ...cartTotals(items) };
  }, [lines, catalog]);
}
