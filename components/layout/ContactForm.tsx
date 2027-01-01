"use client";
import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/components/layout/socials";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Field } from "@/components/ui/Field";
import { site } from "@/data/site";
import { contactRules, topics } from "@/lib/contact";
import { validateForm, type Errors } from "@/lib/validation";

const OtherWays = () => (
  <>Please <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="link">message us on WhatsApp</a> or <a href={`mailto:${site.contact.email}`} className="link">send an email</a>.</>
);

export function ContactForm({ enabled }: { enabled: boolean }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [problem, setProblem] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setProblem("");
    const result = validateForm(e.currentTarget, contactRules);
    setErrors(result.errors);
    if (!result.valid) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(result.data)),
      });
      if (response.ok) return setStatus("sent");
      const reply = await response.json().catch(() => ({}));
      setErrors(reply.errors ?? {});
      setProblem(reply.message ?? "Your message could not be sent just now.");
    } catch {
      setProblem("Your message could not be sent. Check your internet connection and try again.");
    }
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div role="status" className="rounded-card bg-cream p-7 sm:p-10">
        <h2 className="text-3xl">Thank you, your message is sent</h2>
        <p className="mt-3">We will reply to the email address you gave us.</p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>Write another</Button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-card bg-cream p-5 sm:grid-cols-2 sm:p-8">
      <h2 className="text-3xl sm:col-span-2">Send a message</h2>
      {!enabled && <div className="sm:col-span-2"><DemoNotice>This form is not switched on yet. <OtherWays /></DemoNotice></div>}
      <Field label="Name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <div className="grid gap-1 sm:col-span-2">
        <label htmlFor="field-topic" className="font-medium">What is it about?</label>
        <select id="field-topic" name="topic" className="field">{topics.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <Field label="Message" name="message" multiline error={errors.message} className="sm:col-span-2" />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {problem && <p role="alert" className="font-medium text-[#8a2318] sm:col-span-2">{problem} <OtherWays /></p>}
      <Button type="submit" disabled={!enabled || status === "sending"} className="justify-self-start">{status === "sending" ? "Sending…" : "Send message"}</Button>
    </form>
  );
}
