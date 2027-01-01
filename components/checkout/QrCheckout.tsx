"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/context/cart-store";
import { useCatalog } from "@/context/CatalogProvider";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useHydrated } from "@/hooks/useHydrated";
import { track } from "@/lib/analytics";
import { loadAuth } from "@/lib/firebase";
import { detailRules, type OrderDetails, type Quote } from "@/lib/orders";
import { validateForm, type Errors } from "@/lib/validation";
import { CheckoutFields } from "./CheckoutFields";
import { OrderSummary } from "./OrderSummary";
import { QrPayment } from "./QrPayment";

const KEY = "ahandstone-checkout";
/** Kept for this browser tab only, so switching to a UPI app or refreshing does not lose the order. */
interface Draft { details: OrderDetails; quote?: Quote; token?: string }

function loadDraft(): Draft | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}
function storeDraft(draft: Draft | null) {
  try {
    if (draft) sessionStorage.setItem(KEY, JSON.stringify(draft));
    else sessionStorage.removeItem(KEY);
  } catch {
    // Private browsing can refuse storage. The checkout still works without it.
  }
}

/** Links the order to the customer's account when they are signed in. Never holds up or blocks an order. */
async function signInHeader(): Promise<Record<string, string>> {
  const token = async () => {
    const { auth } = await loadAuth();
    await auth.authStateReady();
    return (await auth.currentUser?.getIdToken()) ?? "";
  };
  const found = await Promise.race([token().catch(() => ""), new Promise<string>((done) => setTimeout(done, 6000, ""))]);
  return found ? { Authorization: `Bearer ${found}` } : {};
}

async function post(body: object, headers: Record<string, string> = {}) {
  try {
    const response = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body) });
    return { ok: response.ok, data: await response.json() };
  } catch {
    return { ok: false, data: { message: "We could not reach the shop. Check your connection and try again." } };
  }
}

export function QrCheckout() {
  return useHydrated() ? <Checkout /> : <ProductGridSkeleton count={2} />;
}

function Checkout() {
  const cart = useCartDetails();
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const catalog = useCatalog();
  const [draft, setDraft] = useState<Draft | null>(loadDraft);
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ number: string; emailed: boolean; email: string } | null>(null);

  const update = (next: Draft | null) => {
    setDraft(next);
    storeDraft(next);
  };
  // A quote only stands for the cart it was made from.
  const quote = useMemo(() => {
    const q = draft?.quote;
    const same = q && q.items.length === lines.length && q.items.every((i) => lines.some((l) => l.slug === i.slug && l.quantity === i.quantity));
    return same ? q : undefined;
  }, [draft, lines]);

  const paying = Boolean(quote);
  useEffect(() => {
    if (paying || done) window.scrollTo({ top: 0 });
  }, [paying, done]);

  if (done) {
    return (
      <div role="status">
        <EmptyState
          title="Thank you, we have your order"
          text={`Your order number is ${done.number}. We are checking your payment now. ${done.emailed ? `We have emailed the details to ${done.email}, and will email again once the payment is confirmed. Check your spam folder too.` : "We could not send your email, so please write down your order number. We will contact you once the payment is confirmed."}`}
        >
          <ButtonLink href="/shop">Back to the shop</ButtonLink>
        </EmptyState>
      </div>
    );
  }
  if (!cart.items.length) {
    return <EmptyState title="Nothing to check out" text="Add a piece to your cart first, then come back here."><ButtonLink href="/shop">Shop the collection</ButtonLink></EmptyState>;
  }

  const submitDetails = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { data, errors, valid } = validateForm(e.currentTarget, detailRules);
    setErrors(errors);
    setProblem("");
    if (!valid) return;
    const details = Object.fromEntries(Object.keys(detailRules).map((k) => [k, String(data.get(k) ?? "").trim()])) as unknown as OrderDetails;
    setBusy(true);
    const result = await post({ details, lines });
    setBusy(false);
    if (result.ok) return update({ details, quote: result.data.quote, token: result.data.token });
    setErrors(result.data.errors ?? {});
    setProblem(result.data.message);
  };

  const submitPayment = async (utr: string) => {
    if (!draft) return "";
    const result = await post({ details: draft.details, quote: draft.token, utr }, await signInHeader());
    if (!result.ok) return String(result.data.message);
    // Counted when the order is placed. The payment itself is checked by hand afterwards.
    if (draft.quote) track("purchase", draft.quote.items, { transaction_id: draft.quote.number, value: draft.quote.total, shipping: draft.quote.shipping });
    setDone({ number: result.data.number, emailed: result.data.emailed, email: draft.details.email });
    update(null);
    clear();
    return "";
  };

  if (quote && draft) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <QrPayment quote={quote} onPaid={submitPayment} onBack={() => update({ details: draft.details })} />
        <OrderSummary
          items={quote.items.map((i) => ({ ...i, image: catalog[i.slug]?.image.src, lineTotal: i.price * i.quantity }))}
          subtotal={quote.total - quote.shipping} shipping={quote.shipping} total={quote.total}
        />
      </div>
    );
  }
  return (
    <form onSubmit={submitDetails} noValidate className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
      <div className="space-y-9"><p>Want this order in your order history? <Link href="/account" className="link">Sign in</Link> before you pay. You can also order without an account.</p><CheckoutFields errors={errors} values={draft?.details} /></div>
      <OrderSummary {...cart} items={cart.items.map(({ product, quantity, lineTotal }) => ({ slug: product.slug, name: product.name, image: product.image.src, quantity, lineTotal }))}>
        {problem && <p role="alert" className="mt-4 font-medium text-[#8a2318]">{problem}</p>}
        <Button type="submit" disabled={busy} className="mt-6 w-full">{busy ? "Please wait" : "Continue to payment"}</Button>
        <p className="mt-3 text-[0.95rem] text-brown-deep">Next, you will pay by UPI. Nothing is charged yet.</p>
      </OrderSummary>
    </form>
  );
}
