"use client";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ordersEnabled, orderWhen, statusLabels, type Order } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";

const notes = {
  checking: "We are checking your payment and will email you once it is confirmed.",
  paid: "Your payment is confirmed.",
  "not-received": "We could not find this payment. Please contact us with your UPI reference.",
} as const;

const HistoryCard = ({ order }: { order: Order }) => (
  <li className="rounded-card bg-cream p-5 sm:p-6">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h3 className="text-2xl">{order.number}</h3>
      <p className="font-medium">{statusLabels[order.status]}</p>
    </div>
    <p className="text-[0.95rem] text-brown-deep">{orderWhen(order.createdAt)}</p>
    <ul className="mt-3">
      {order.items.map((i) => <li key={i.slug} className="flex justify-between gap-4"><span>{i.name} × {i.quantity}</span><span>{formatPrice(i.price * i.quantity)}</span></li>)}
      <li className="flex justify-between gap-4"><span>Shipping</span><span>{order.shipping ? formatPrice(order.shipping) : "Free"}</span></li>
      <li className="mt-2 flex justify-between gap-4 border-t border-line pt-2 font-semibold"><span>Total</span><span>{formatPrice(order.total)}</span></li>
    </ul>
    <p className="mt-3">{notes[order.status]}</p>
    <p className="mt-2 break-words text-[0.95rem] text-brown-deep">
      Delivering to {order.details.name}, {order.details.address}, {order.details.city}, {order.details.state} {order.details.pin}<br />UPI reference {order.utr}
    </p>
  </li>
);

export function OrderHistory({ getToken }: { getToken: () => Promise<string> }) {
  const [orders, setOrders] = useState<Order[] | null>(ordersEnabled ? null : []);
  const [problem, setProblem] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/orders/mine", { headers: { Authorization: `Bearer ${await getToken()}` } });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setOrders(data.orders);
      setProblem("");
    } catch (e) {
      setProblem(e instanceof SyntaxError || e instanceof TypeError || !(e instanceof Error) ? "Your orders could not be loaded. Please try again." : e.message);
    }
  }, [getToken]);

  useEffect(() => {
    if (!ordersEnabled) return;
    const timer = setTimeout(load, 0);
    return () => clearTimeout(timer);
  }, [load]);

  return (
    <section aria-labelledby="orders-heading">
      <h2 id="orders-heading" className="mb-4 text-3xl">Order history</h2>
      {problem ? (
        <div className="space-y-3"><p role="alert">{problem}</p><Button variant="outline" onClick={load}>Try again</Button></div>
      ) : !orders ? (
        <div role="status" aria-label="Loading your orders" className="h-40 animate-shimmer rounded-card bg-cream" />
      ) : orders.length ? (
        <ul className="space-y-4">{orders.map((o) => <HistoryCard key={o.utr} order={o} />)}</ul>
      ) : (
        <p>{ordersEnabled ? "No orders yet. Orders you place while signed in will show here." : "No orders yet. Your orders will show here once online ordering opens."}</p>
      )}
    </section>
  );
}
