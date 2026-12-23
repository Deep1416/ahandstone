"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { isEmail } from "@/lib/validation";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState(isEmail(String(new FormData(e.currentTarget).get("email"))) ? "done" : "error");
  };
  return (
    <section aria-labelledby="newsletter-heading" className="bg-cream section">
      <div className="wrap max-w-3xl! text-center">
        <h2 id="newsletter-heading" className="text-4xl sm:text-5xl">Letters from the nest</h2>
        <p className="mt-3">New pieces, stone stories and the odd sparrow sighting. About once a month.</p>
        {state === "done" ? (
          <p role="status" className="mt-6 font-medium text-teal">That email looks right. Sign-ups are not connected in this demo, so nothing was sent or saved.</p>
        ) : (
          <form onSubmit={submit} noValidate className="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label className="flex-1 text-left">
              <span className="sr-only">Email address</span>
              <input type="email" name="email" autoComplete="email" placeholder="you@example.com" aria-invalid={state === "error"} aria-describedby="newsletter-note" className="field rounded-full! px-5!" />
            </label>
            <Button type="submit">Join the list</Button>
          </form>
        )}
        <p id="newsletter-note" role={state === "error" ? "alert" : undefined} className={state === "error" ? "mt-3 font-medium text-[#8a2318]" : "mt-3 text-[0.95rem] text-brown-deep"}>
          {state === "error" ? "Please enter a full email address, like you@example.com." : "Demo form. No emails are sent."}
        </p>
      </div>
    </section>
  );
}
