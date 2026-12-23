"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { Order } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";

export type OrderAction = "paid" | "not-received" | "resend";

const labels = { checking: "Payment being checked", paid: "Paid", "not-received": "Payment not found" } as const;
const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

export function OrderCard({ order, busy, onAction }: { order: Order; busy: boolean; onAction: (order: Order, action: OrderAction) => void }) {
  const [confirming, setConfirming] = useState(false);
  const { details: d } = order;
  const run = (action: OrderAction) => {
    setConfirming(false);
    onAction(order, action);
  };
  return (
    <article className="rounded-card bg-cream p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl">{order.number}</h3>
        <p className="font-medium">{labels[order.status]}</p>
      </div>
      <p className="text-[0.95rem] text-brown-deep">{when.format(new Date(order.createdAt))}</p>
      <p className="mt-3 text-lg">Look for <strong>{formatPrice(order.total)}</strong> with UTR <strong className="select-all">{order.utr}</strong></p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <div>
          <h4 className="text-xl">Items</h4>
          <ul>{order.items.map((i) => <li key={i.slug}>{i.name} × {i.quantity}</li>)}</ul>
          <p className="text-[0.95rem] text-brown-deep">Shipping: {order.shipping ? formatPrice(order.shipping) : "Free"}</p>
          {d.gift && <p className="mt-2 break-words">Gift note: {d.gift}</p>}
        </div>
        <address className="break-words not-italic">
          <h4 className="text-xl">Deliver to</h4>
          {d.name}<br />{d.address}<br />{d.city}, {d.state} {d.pin}<br />{d.phone}<br />{d.email}
        </address>
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        {order.status === "paid" && <Button variant="outline" disabled={busy} onClick={() => run("resend")}>Send email again</Button>}
        {order.status !== "paid" && (confirming ? (
          <>
            <Button disabled={busy} onClick={() => run("paid")}>Yes, the money is in my account</Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>Not yet</Button>
          </>
        ) : (
          <>
            <Button disabled={busy} onClick={() => setConfirming(true)}>Mark as paid</Button>
            {order.status === "checking" && <Button variant="outline" disabled={busy} onClick={() => run("not-received")}>Payment not found</Button>}
          </>
        ))}
      </div>
    </article>
  );
}
