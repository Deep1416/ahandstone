"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Field } from "@/components/ui/Field";
import { isEmail, validateForm, type Errors } from "@/lib/validation";

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateForm(e.currentTarget, {
      name: (v) => !v && "Please tell us your name.",
      email: (v) => !isEmail(v) && "Enter a full email address, like you@example.com.",
      message: (v) => v.length < 10 && "Please write at least 10 characters so we can help.",
    });
    setErrors(result.errors);
    setSent(result.valid);
  };

  if (sent) {
    return (
      <div role="status" className="rounded-card bg-cream p-7 sm:p-10">
        <h2 className="text-3xl">Your message looks good</h2>
        <p className="mt-3">This is a demo form, so nothing was sent. Connect an email service to start receiving messages.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Write another</Button>
      </div>
    );
  }
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-card bg-cream p-5 sm:grid-cols-2 sm:p-8">
      <h2 className="text-3xl sm:col-span-2">Send a message</h2>
      <Field label="Name" name="name" autoComplete="name" error={errors.name} />
      <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <div className="grid gap-1 sm:col-span-2">
        <label htmlFor="field-topic" className="font-medium">What is it about?</label>
        <select id="field-topic" name="topic" className="field">
          <option>A piece I like</option><option>An order</option><option>A custom request</option><option>Something else</option>
        </select>
      </div>
      <Field label="Message" name="message" multiline error={errors.message} className="sm:col-span-2" />
      <div className="sm:col-span-2"><DemoNotice>Demo form. It checks your entries but does not send them.</DemoNotice></div>
      <Button type="submit" className="justify-self-start">Send message</Button>
    </form>
  );
}
