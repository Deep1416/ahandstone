"use client";
import { useState, type FormEvent } from "react";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { EmptyState } from "@/components/ui/EmptyState";
import { CheckoutFields } from "./CheckoutFields";
import { OrderSummary } from "./OrderSummary";
import { useCart } from "@/context/cart-store";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useHydrated } from "@/hooks/useHydrated";
import { detailRules } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";
import { validateForm, type Errors } from "@/lib/validation";

export function DemoCheckout() {
  const cart = useCartDetails();
  const clear = useCart((s) => s.clear);
  const hydrated = useHydrated();
  const [errors, setErrors] = useState<Errors>({});
  const [doneTotal, setDoneTotal] = useState<number | null>(null);

  if (!hydrated) return <ProductGridSkeleton count={2} />;
  if (doneTotal !== null) {
    return (
      <div role="status">
        <EmptyState title="Demo order complete" text={`In a live shop you would now pay ${formatPrice(doneTotal)}. No order was placed, no payment was taken and your details were not saved.`}>
          <ButtonLink href="/shop">Back to the shop</ButtonLink>
        </EmptyState>
      </div>
    );
  }
  if (!cart.items.length) {
    return <EmptyState title="Nothing to check out" text="Add a piece to your cart first, then come back here."><ButtonLink href="/shop">Shop the collection</ButtonLink></EmptyState>;
  }

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateForm(e.currentTarget, detailRules);
    setErrors(result.errors);
    if (!result.valid) return;
    setDoneTotal(cart.total);
    clear();
    window.scrollTo({ top: 0 });
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <div className="space-y-9">
        <DemoNotice><strong>Demo checkout.</strong> No payment is taken, no order is created and nothing you type leaves this page. Please use made-up details.</DemoNotice>
        <CheckoutFields errors={errors} />
        <section aria-labelledby="payment-heading">
          <h2 id="payment-heading" className="text-3xl">Payment</h2>
          <p className="mt-2">UPI, cards and cash on delivery will appear here once a payment provider is connected.</p>
        </section>
      </div>
      <OrderSummary {...cart} items={cart.items.map(({ product, quantity, lineTotal }) => ({ slug: product.slug, name: product.name, image: product.image.src, quantity, lineTotal }))}>
        <Button type="submit" className="mt-6 w-full">Place demo order</Button>
      </OrderSummary>
    </form>
  );
}
