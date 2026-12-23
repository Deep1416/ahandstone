"use client";
import { X } from "lucide-react";
import { useCallback } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useUi } from "@/context/ui-store";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useDialog } from "@/hooks/useDialog";
import { CartLineItem } from "./CartLineItem";
import { CartSummary, FreeShippingNote } from "./CartSummary";

export function CartDrawer() {
  const { cartOpen, setCartOpen } = useUi();
  const close = useCallback(() => setCartOpen(false), [setCartOpen]);
  const dialog = useDialog(cartOpen, close);
  const cart = useCartDetails();

  return (
    <dialog {...dialog} className="drawer drawer-right" aria-labelledby="cart-title">
      {cartOpen && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h2 id="cart-title" className="text-2xl">Your cart ({cart.count})</h2>
            <button type="button" onClick={close} aria-label="Close cart" className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-beige"><X className="size-6" /></button>
          </div>
          {cart.items.length ? (
            <>
              <ul className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
                {cart.items.map((item) => <CartLineItem key={item.slug} item={item} onNavigate={close} />)}
              </ul>
              <div className="border-t border-line px-5 py-5">
                <FreeShippingNote untilFreeShipping={cart.untilFreeShipping} />
                <CartSummary {...cart} />
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <ButtonLink href="/cart" variant="outline" onClick={close} className="px-3">View cart</ButtonLink>
                  <ButtonLink href="/checkout" onClick={close} className="px-3">Checkout</ButtonLink>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <p className="font-serif text-3xl font-semibold text-teal">Your cart is empty</p>
              <p className="mb-6 mt-2">Have a wander through the collection. Something small might be waiting for you.</p>
              <ButtonLink href="/shop" onClick={close}>Shop the collection</ButtonLink>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
