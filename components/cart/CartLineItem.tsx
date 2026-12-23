"use client";
import { Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { useCart } from "@/context/cart-store";
import type { CartItem } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export function CartLineItem({ item, onNavigate }: { item: CartItem; onNavigate?: () => void }) {
  const { setQuantity, remove } = useCart();
  const { product, quantity, lineTotal } = item;
  return (
    <li className="flex gap-4 border-b border-line py-5 first:pt-0">
      <Image src={product.image.src} alt="" width={112} height={112} className="size-24 shrink-0 rounded-lg object-cover sm:size-28" />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-3">
          <h3 className="text-xl"><Link href={`/product/${product.slug}`} onClick={onNavigate} className="underline-offset-4 hover:underline">{product.name}</Link></h3>
          <p className="font-semibold">{formatPrice(lineTotal)}</p>
        </div>
        <p className="mb-2 text-[0.95rem] text-brown-deep">{formatPrice(product.price)} each</p>
        <div className="mt-auto flex items-center justify-between">
          <QuantitySelector value={quantity} max={product.stock} onChange={(q) => setQuantity(product.slug, q, product.stock)} label={`Quantity of ${product.name}`} />
          <button type="button" onClick={() => remove(product.slug)} aria-label={`Remove ${product.name}`} className="grid size-11 place-items-center rounded-full text-brown-deep hover:bg-beige hover:text-ink"><Trash2 className="size-5" /></button>
        </div>
      </div>
    </li>
  );
}
