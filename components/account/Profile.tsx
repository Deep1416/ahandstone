"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import type { Account } from "@/hooks/useAuth";
import { authMessage } from "@/lib/firebase";

export function Profile({ account, onSave }: { account: Account; onSave: (name: string) => Promise<void> }) {
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("profileName") ?? "").replace(/\s+/g, " ").trim();
    const invalid = !name ? "Please enter your name." : name.length > 80 ? "Please shorten your name." : "";
    setError(invalid);
    if (invalid) return;
    setBusy(true);
    try {
      await onSave(name);
      setEditing(false);
      setMessage("Your name is saved.");
    } catch (e) {
      setError(authMessage(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section aria-labelledby="profile-heading" className="rounded-card bg-cream p-6 sm:p-8">
      <h2 id="profile-heading" className="text-3xl">Profile</h2>
      {editing ? (
        <form onSubmit={submit} noValidate className="mt-4 grid max-w-md gap-4">
          <Field label="Name" name="profileName" autoComplete="name" defaultValue={account.name} error={error || undefined} />
          <div className="flex flex-wrap gap-3">
            <Button type="submit" disabled={busy}>{busy ? "Saving" : "Save"}</Button>
            <Button variant="outline" disabled={busy} onClick={() => { setEditing(false); setError(""); }}>Cancel</Button>
          </div>
        </form>
      ) : (
        <>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2">
            <dt className="text-brown-deep">Name</dt><dd className="break-words">{account.name || "Not added yet"}</dd>
            <dt className="text-brown-deep">Email</dt><dd className="break-all">{account.email}{account.verified && " (confirmed)"}</dd>
          </dl>
          <Button variant="outline" className="mt-5" onClick={() => { setEditing(true); setMessage(""); }}>Edit name</Button>
        </>
      )}
      <p role="status" className="mt-3 font-medium text-teal empty:hidden">{message}</p>
    </section>
  );
}
