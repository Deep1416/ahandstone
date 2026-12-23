"use client";
import { ordersEnabled } from "@/lib/orders";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/cart-store";
import { track } from "@/lib/analytics";
import { useAddToCart } from "@/hooks/useAddToCart";
import type { ProductCardData } from "@/types";
import { cx, formatPrice } from "@/lib/utils";
import { WishlistButton } from "./WishlistButton";

export function PurchasePanel({ product }: { product: ProductCardData }) {
  const [quantity, setQuantity] = useState(1);
  const [showBar, setShowBar] = useState(false);
  const actions = useRef<HTMLDivElement>(null);
  const add = useAddToCart();
  const addLine = useCart((s) => s.add);
  const router = useRouter();
  const soldOut = product.stock === 0;

  // The sticky bar appears once the main buttons have scrolled above the screen, or before they are reached.
  useEffect(() => {
    const el = actions.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setShowBar(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const buyNow = () => {
    const added = addLine(product.slug, quantity, product.stock);
    if (added) track("add_to_cart", [{ ...product, quantity: added }]);
    router.push("/checkout");
  };

  return (
    <>
      <p className={cx("flex items-center gap-2 font-medium", soldOut ? "text-brown-deep" : "text-teal")}>
        <span className={cx("size-2 rounded-full", soldOut ? "bg-brown" : "bg-teal")} />
        {soldOut ? "Sold out" : product.stock <= 3 ? `Only ${product.stock} left` : "In stock"}
      </p>
      <div ref={actions} className="mt-4 flex flex-wrap items-center gap-3">
        {!soldOut && <QuantitySelector value={quantity} max={product.stock} onChange={setQuantity} label="Quantity" />}
        <WishlistButton slug={product.slug} name={product.name} withLabel />
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <Button disabled={soldOut} onClick={() => add(product, quantity, { openCart: true })}>{soldOut ? "Sold out" : "Add to cart"}</Button>
          {!soldOut && <Button variant="outline" onClick={buyNow}>{ordersEnabled ? "Buy now" : "Buy now (demo)"}</Button>}
        </div>
      </div>
      {!soldOut && (
        <div
          inert={!showBar}
          className={cx("fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-line bg-cream px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 transition-transform duration-300 lg:hidden", showBar ? "translate-y-0" : "translate-y-full")}
        >
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate font-serif text-lg font-semibold text-teal">{product.name}</p>
            <p className="font-semibold">{formatPrice(product.price)}</p>
          </div>
          <Button onClick={() => add(product, quantity, { openCart: true })} className="shrink-0 px-6">Add to cart</Button>
        </div>
      )}
    </>
  );
}
