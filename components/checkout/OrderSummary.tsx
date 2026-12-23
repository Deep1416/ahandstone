import Image from "next/image";
import type { ReactNode } from "react";
import { CartSummary } from "@/components/cart/CartSummary";
import { formatPrice } from "@/lib/utils";

export interface SummaryItem { slug: string; name: string; image?: string; quantity: number; lineTotal: number }
interface Props { items: SummaryItem[]; subtotal: number; shipping: number; total: number; children?: ReactNode }

export const OrderSummary = ({ items, children, ...totals }: Props) => (
  <section aria-labelledby="order-heading" className="self-start rounded-card bg-cream p-6 sm:p-8 lg:sticky lg:top-32">
    <h2 id="order-heading" className="mb-4 text-3xl">Your order</h2>
    <ul className="mb-5 space-y-3">
      {items.map(({ slug, name, image, quantity, lineTotal }) => (
        <li key={slug} className="flex items-center gap-3">
          {image && <Image src={image} alt="" width={64} height={64} className="size-16 rounded-lg object-cover" />}
          <span className="flex-1 leading-snug">{name}<span className="block text-[0.95rem] text-brown-deep">Quantity {quantity}</span></span>
          <span className="font-semibold">{formatPrice(lineTotal)}</span>
        </li>
      ))}
    </ul>
    <CartSummary {...totals} />
    {children}
  </section>
);
