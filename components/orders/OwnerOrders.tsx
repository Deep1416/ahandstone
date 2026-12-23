"use client";
import { useCallback, useEffect, useState } from "react";
import { AuthForm } from "@/components/account/AuthForm";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import type { Order } from "@/lib/orders";
import { OrderCard, type OrderAction } from "./OrderCard";

export function OwnerOrders() {
  const { state, signOut, getToken, ...auth } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const signedIn = state.status === "in";

  const call = useCallback(async (path: string, init: RequestInit = {}) => {
    const response = await fetch(path, { ...init, headers: { "Content-Type": "application/json", Authorization: `Bearer ${await getToken()}` } });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    return data;
  }, [getToken]);

  const load = useCallback(async () => {
    try {
      const data = await call("/api/orders");
      setOrders(data.orders);
      setMessage("");
    } catch (e) {
      setOrders(null);
      setMessage(e instanceof Error ? e.message : "Orders could not be loaded.");
    }
  }, [call]);

  useEffect(() => {
    if (!signedIn) return;
    const timer = setTimeout(load, 0);
    return () => clearTimeout(timer);
  }, [signedIn, load]);

  const act = async (order: Order, action: OrderAction) => {
    setBusy(true);
    try {
      const data = await call(`/api/orders/${order.utr}`, { method: "PATCH", body: JSON.stringify({ action }) });
      setOrders((list) => list?.map((o) => (o.utr === order.utr ? data.order : o)) ?? null);
      setMessage(
        action === "not-received" ? `${order.number} is marked as payment not found. No email was sent.`
          : data.emailed === false ? `${order.number} is paid, but the email could not be sent. Try "Send email again".`
            : `${order.number} is paid and the customer has been emailed. Remember to lower the stock in data/products.ts.`,
      );
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "That did not work. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (state.status === "loading") return <div role="status" aria-label="Loading" className="h-64 animate-shimmer rounded-card bg-cream" />;
  if (state.status === "error") return <p role="alert">{state.message}</p>;
  if (state.status === "out") return <><p className="mb-5">Sign in with the shop owner’s account to see orders.</p><AuthForm {...auth} /></>;

  const waiting = orders?.filter((o) => o.status === "checking") ?? [];
  const rest = orders?.filter((o) => o.status !== "checking") ?? [];
  const group = (title: string, list: Order[], empty: string) => (
    <section className="space-y-4">
      <h2 className="text-3xl">{title} ({list.length})</h2>
      {list.length ? list.map((o) => <OrderCard key={o.utr} order={o} busy={busy} onAction={act} />) : <p>{empty}</p>}
    </section>
  );
  return (
    <div className="max-w-4xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="break-all">Signed in as {state.account.email}</p>
        <div className="flex gap-3">
          <Button variant="outline" onClick={load}>Refresh</Button>
          <Button variant="outline" onClick={() => { setOrders(null); setMessage(""); void signOut(); }}>Sign out</Button>
        </div>
      </div>
      <p role="status" className="font-medium text-teal">{message}</p>
      {orders && (
        <>
          {group("Payments to check", waiting, "Nothing is waiting for you.")}
          {group("Checked orders", rest, "Orders you have checked will show here.")}
        </>
      )}
    </div>
  );
}
