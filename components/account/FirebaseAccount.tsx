"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { authMessage } from "@/lib/firebase";
import { AccountTiles } from "./AccountTiles";
import { AuthForm } from "./AuthForm";

export function FirebaseAccount() {
  const { state, resendVerification, signOut, deleteAccount, ...actions } = useAuth();
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);

  const run = async (action: () => Promise<void>, done = "") => {
    setBusy(true);
    setMessage("");
    try {
      await action();
      setMessage(done);
      setConfirming(false);
    } catch (e) {
      setMessage(authMessage(e));
    } finally {
      setBusy(false);
    }
  };

  if (state.status === "loading") return <div role="status" aria-label="Loading your account" className="h-80 max-w-lg animate-shimmer rounded-card bg-cream" />;
  if (state.status === "error") return <p role="alert">{state.message}</p>;
  if (state.status === "out") {
    return (
      <div className="space-y-4">
        {message && <p role="status" className="font-medium text-teal">{message}</p>}
        <AuthForm {...actions} />
      </div>
    );
  }

  const { name, email, verified } = state.account;
  return (
    <div className="max-w-3xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h2 className="text-4xl">Hello{name && `, ${name}`}</h2><p className="mt-1 break-all text-brown-deep">{email}</p></div>
        <Button variant="outline" disabled={busy} onClick={() => run(signOut, "You are signed out.")}>Sign out</Button>
      </div>
      {!verified && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-cream p-5">
          <p>Please confirm your email using the link we sent you.</p>
          <Button variant="outline" disabled={busy} onClick={() => run(resendVerification, "Done. If your email still needs confirming, a new link is on its way.")}>Check or resend</Button>
        </div>
      )}
      {message && <p role="status" className="font-medium text-teal">{message}</p>}
      <AccountTiles />
      <p className="text-[0.95rem] text-brown-deep">Your cart and wishlist are kept in this browser, not in your account.</p>
      <section aria-labelledby="delete-heading" className="border-t border-line pt-6">
        <h2 id="delete-heading" className="text-2xl">Delete account</h2>
        <p className="mb-4 mt-1">This permanently removes your sign-in details and cannot be undone.</p>
        {confirming ? (
          <div className="flex flex-wrap gap-3">
            <Button disabled={busy} onClick={() => run(deleteAccount, "Your account has been deleted.")}>Yes, delete my account</Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>Keep it</Button>
          </div>
        ) : (
          <Button variant="outline" onClick={() => setConfirming(true)}>Delete my account</Button>
        )}
      </section>
    </div>
  );
}
