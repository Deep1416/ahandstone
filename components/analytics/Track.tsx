"use client";
import { useEffect, useRef } from "react";
import { useCookieChoice } from "@/context/cookie-store";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useHydrated } from "@/hooks/useHydrated";
import { track } from "@/lib/analytics";

/** Counts a product view, including when the visitor accepts cookies on this page. */
export function TrackProduct({ slug, name, price, category }: { slug: string; name: string; price: number; category: string }) {
  const accepted = useCookieChoice((s) => s.choice === "yes");
  useEffect(() => {
    if (accepted) track("view_item", [{ slug, name, price, category }]);
  }, [accepted, slug, name, price, category]);
  return null;
}

/** Counts one checkout start per visit to the page. */
export function TrackCheckout() {
  const accepted = useCookieChoice((s) => s.choice === "yes");
  const { items } = useCartDetails();
  const ready = useHydrated();
  const sent = useRef(false);
  useEffect(() => {
    if (!accepted || !ready || sent.current || !items.length) return;
    sent.current = true;
    track("begin_checkout", items.map(({ product, quantity }) => ({ ...product, quantity })));
  }, [accepted, ready, items]);
  return null;
}
