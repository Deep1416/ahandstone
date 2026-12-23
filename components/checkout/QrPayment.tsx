"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { cleanUtr, isUtr, upi, upiLink, type Quote } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";

interface Props { quote: Quote; onPaid: (utr: string) => Promise<string>; onBack: () => void }

export function QrPayment({ quote, onPaid, onBack }: Props) {
  const link = upiLink(quote);
  const [qr, setQr] = useState("");
  const [copied, setCopied] = useState("");
  const [error, setError] = useState("");
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let current = true;
    import("qrcode")
      .then((m) => m.toDataURL(link, { width: 640, margin: 2, errorCorrectionLevel: "M", color: { dark: "#000000", light: "#ffffff" } }))
      .then((src) => current && setQr(src))
      .catch(() => current && setProblem("The QR code could not be shown. Please pay to the UPI ID instead."));
    return () => {
      current = false;
    };
  }, [link]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(upi.id);
      setCopied("UPI ID copied.");
    } catch {
      setCopied("Press and hold the UPI ID to copy it.");
    }
  };
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const utr = cleanUtr(String(new FormData(e.currentTarget).get("utr") ?? ""));
    const invalid = isUtr(utr) ? "" : "Enter the 12-digit UPI reference number.";
    setError(invalid);
    setProblem("");
    if (invalid) return;
    setBusy(true);
    const message = await onPaid(utr);
    if (message) {
      setProblem(message);
      setBusy(false);
    }
  };

  return (
    <div className="space-y-9">
      <section aria-labelledby="pay-heading">
        <h2 id="pay-heading" className="text-3xl">1. Pay {formatPrice(quote.total)} by UPI</h2>
        <p className="mt-2">Order number <strong>{quote.number}</strong>. The amount fills in by itself, so please do not change it.</p>
        <div className="mt-5 flex flex-col items-start gap-6 sm:flex-row">
          <div className="size-60 shrink-0 rounded-card bg-white p-2 shadow-card">
            {/* eslint-disable-next-line @next/next/no-img-element -- generated in the browser, so there is nothing to optimise */}
            {qr && <img src={qr} width={224} height={224} alt={`UPI QR code to pay ${formatPrice(quote.total)} to ${upi.name}`} className="size-full" />}
          </div>
          <div className="space-y-4">
            <p>Scan the code with any UPI app, such as Google Pay, PhonePe or Paytm.</p>
            <a href={link} className="inline-flex min-h-12 items-center justify-center rounded-full bg-teal px-7 py-2.5 font-medium text-cream hover:bg-teal-deep md:hidden">Open my UPI app</a>
            <div>
              <p>Or pay to this UPI ID:</p>
              <p className="select-all break-all text-lg font-semibold">{upi.id}</p>
              <p>Name: {upi.name}</p>
              <button type="button" onClick={copy} className="link min-h-11">Copy UPI ID</button>
              <p role="status" className="text-[0.95rem] text-teal">{copied}</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-labelledby="utr-heading" className="rounded-card bg-cream p-6 sm:p-8">
        <h2 id="utr-heading" className="text-3xl">2. Tell us you have paid</h2>
        <p className="mt-2">Your order is only placed after this step. Open the payment in your UPI app and copy the 12-digit number called <strong>UTR</strong>, <strong>UPI reference</strong> or <strong>UPI transaction ID</strong>.</p>
        <form onSubmit={submit} noValidate className="mt-5 grid max-w-md gap-4">
          <Field label="UPI reference number (UTR)" name="utr" inputMode="numeric" autoComplete="off" maxLength={20} error={error} hint="12 digits" />
          {problem && <p role="alert" className="font-medium text-[#8a2318]">{problem}</p>}
          <Button type="submit" disabled={busy}>{busy ? "Placing your order" : "Place my order"}</Button>
        </form>
        <p className="mt-4 text-[0.95rem] text-brown-deep">We check every payment by hand and email you once it is confirmed. We will never ask for your UPI PIN.</p>
      </section>
      <button type="button" onClick={onBack} disabled={busy} className="link min-h-11">Change my details</button>
    </div>
  );
}
