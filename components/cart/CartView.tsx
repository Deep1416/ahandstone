"use client";
import { ordersEnabled } from "@/lib/orders";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useHydrated } from "@/hooks/useHydrated";
import { CartLineItem } from "./CartLineItem";
import { CartSummary, FreeShippingNote } from "./CartSummary";

export function CartView() {
  const cart = useCartDetails();
  if (!useHydrated()) return <ProductGridSkeleton count={2} />;
  if (!cart.items.length) {
    return (
      <EmptyState title="Your cart is empty" text="Nothing gathered yet. Take your time; good things are found slowly.">
        <ButtonLink href="/shop">Shop the collection</ButtonLink>
        <ButtonLink href="/wishlist" variant="outline">View wishlist</ButtonLink>
      </EmptyState>
    );
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
      <section aria-labelledby="items-heading">
        <h2 id="items-heading" className="sr-only">Items</h2>
        <ul>{cart.items.map((item) => <CartLineItem key={item.slug} item={item} />)}</ul>
      </section>
      <section aria-labelledby="summary-heading" className="self-start rounded-card bg-cream p-6 sm:p-8 lg:sticky lg:top-32">
        <h2 id="summary-heading" className="mb-4 text-3xl">Order summary</h2>
        <FreeShippingNote untilFreeShipping={cart.untilFreeShipping} />
        <CartSummary {...cart} />
        <ButtonLink href="/checkout" className="mt-6 w-full">{ordersEnabled ? "Go to checkout" : "Go to demo checkout"}</ButtonLink>
        <ButtonLink href="/shop" variant="outline" className="mt-3 w-full">Keep shopping</ButtonLink>
      </section>
    </div>
  );
}
