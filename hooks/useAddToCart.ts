"use client";
import { useCallback } from "react";
import { useCart } from "@/context/cart-store";
import { useUi } from "@/context/ui-store";
import { track } from "@/lib/analytics";

/** Adds to cart with stock checks, opens the drawer on success and explains when the limit is reached. */
export function useAddToCart() {
  const add = useCart((s) => s.add);
  const toast = useUi((s) => s.toast);
  const setCartOpen = useUi((s) => s.setCartOpen);
  return useCallback(
    (product: { slug: string; name: string; stock: number; price: number; category: string }, quantity: number, { openCart = false } = {}) => {
      const added = add(product.slug, quantity, product.stock);
      if (added === 0) toast(`You already have all ${product.stock} we have in your cart`, { label: "Cart", href: "/cart" });
      else {
        track("add_to_cart", [{ ...product, quantity: added }]);
        if (openCart) setCartOpen(true);
        else toast(added < quantity ? `Only ${added} more available, added to cart` : "Added to your cart", { label: "View", href: "/cart" });
      }
      return added;
    },
    [add, toast, setCartOpen],
  );
}
