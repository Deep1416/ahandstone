"use client";
import { ordersEnabled } from "@/lib/orders";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useWishlist } from "@/context/wishlist-store";
import { useCartDetails } from "@/hooks/useCartDetails";

export function AccountTiles() {
  const saved = useWishlist((s) => s.slugs.length);
  const inCart = useCartDetails().count;
  const tiles = [
    { href: "/wishlist", label: "Wishlist", value: `${saved} saved`, Icon: Heart },
    { href: "/cart", label: "Cart", value: `${inCart} ${inCart === 1 ? "item" : "items"}`, Icon: ShoppingBag },
  ];
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2">
        {tiles.map(({ href, label, value, Icon }) => (
          <li key={href}><Link href={href} className="flex items-center gap-4 rounded-card bg-cream p-6 transition-shadow hover:shadow-card"><Icon className="size-7 stroke-[1.4] text-teal" /><span><span className="block font-serif text-2xl font-semibold text-teal">{label}</span>{value}</span></Link></li>
        ))}
      </ul>
      <section aria-labelledby="orders-heading"><h2 id="orders-heading" className="text-3xl">Orders</h2><p className="mt-2">{ordersEnabled ? "We email you when an order is received and again when your payment is confirmed. Orders are not listed here yet." : "No orders yet. Order history will show here once online ordering is connected."}</p></section>
    </>
  );
}
