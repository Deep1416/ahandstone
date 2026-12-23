import { shipping as rules } from "@/data/site";
import { formatPrice } from "@/lib/utils";

export function FreeShippingNote({ untilFreeShipping }: { untilFreeShipping: number }) {
  const progress = Math.min(100, ((rules.freeAbove - untilFreeShipping) / rules.freeAbove) * 100);
  return (
    <div className="mb-4">
      <p className="text-[0.95rem]">{untilFreeShipping > 0 ? <>Add <strong>{formatPrice(untilFreeShipping)}</strong> more for free shipping</> : <strong className="text-teal">Your order ships free</strong>}</p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line/60" aria-hidden="true"><div className="h-full rounded-full bg-teal transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>
    </div>
  );
}

export const CartSummary = ({ subtotal, shipping, total }: { subtotal: number; shipping: number; total: number }) => (
  <dl className="space-y-1.5">
    <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
    <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? formatPrice(shipping) : "Free"}</dd></div>
    <div className="flex justify-between border-t border-line pt-2.5 text-xl font-semibold"><dt>Total</dt><dd data-testid="cart-total">{formatPrice(total)}</dd></div>
  </dl>
);
