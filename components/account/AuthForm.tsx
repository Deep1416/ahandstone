"use client";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import type { useAuth } from "@/hooks/useAuth";
import { authMessage } from "@/lib/firebase";
import { isEmail, validateForm, type Errors } from "@/lib/validation";

type Mode = "signin" | "signup" | "reset";
type Actions = Pick<ReturnType<typeof useAuth>, "signIn" | "signUp" | "signInWithGoogle" | "resetPassword">;

const copy = {
  signin: { title: "Sign in", button: "Sign in" },
  signup: { title: "Create your account", button: "Create account" },
  reset: { title: "Reset your password", button: "Send reset link" },
} as const;

const GoogleMark = () => (
  <svg viewBox="0 0 48 48" className="size-5" aria-hidden="true">
    <path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10.1 10.1 0 0 1-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1z" />
    <path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.3l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.9-12.3-9.1H4.3v5.7A22 22 0 0 0 24 46z" />
    <path fill="#FBBC05" d="M11.7 28.2a13.2 13.2 0 0 1 0-8.4v-5.7H4.3a22 22 0 0 0 0 19.8z" />
    <path fill="#EA4335" d="M24 10.7c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3A22 22 0 0 0 4.3 14.1l7.4 5.7c1.8-5.2 6.6-9.1 12.3-9.1z" />
  </svg>
);

export function AuthForm({ signIn, signUp, signInWithGoogle, resetPassword }: Actions) {
  const [mode, setMode] = useState<Mode>("signin");
  const [errors, setErrors] = useState<Errors>({});
  const [problem, setProblem] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const change = (next: Mode) => {
    setMode(next);
    setErrors({});
    setProblem("");
    setNotice("");
  };
  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setProblem("");
    setNotice("");
    try {
      await action();
    } catch (e) {
      setProblem(authMessage(e));
    } finally {
      setBusy(false);
    }
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { data, errors, valid } = validateForm(e.currentTarget, {
      ...(mode === "signup" && { name: (v: string) => !v && "Please tell us your name." }),
      email: (v) => !isEmail(v) && "Enter a full email address, like you@example.com.",
      ...(mode === "signin" && { password: (v: string) => !v && "Please enter your password." }),
      ...(mode === "signup" && { password: (v: string) => v.length < 8 && "Use at least 8 characters." }),
    });
    setErrors(errors);
    if (!valid) return;
    const email = String(data.get("email")).trim();
    const password = String(data.get("password") ?? "");
    void run(async () => {
      if (mode === "signin") return signIn(email, password);
      if (mode === "signup") return signUp(String(data.get("name")).trim(), email, password);
      await resetPassword(email);
      setNotice("If that email has an account, a reset link is on its way. Check your spam folder too.");
    });
  };

  const textButton = "link min-h-11";
  return (
    <section aria-labelledby="auth-heading" className="max-w-lg rounded-card bg-cream p-6 sm:p-8">
      <h2 id="auth-heading" className="text-3xl">{copy[mode].title}</h2>
      {mode === "reset" && <p className="mt-2">Enter your email and we will send you a link to choose a new password.</p>}
      <form key={mode} onSubmit={submit} noValidate className="mt-5 grid gap-4">
        {mode === "signup" && <Field label="Name" name="name" autoComplete="name" error={errors.name} />}
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
        {mode !== "reset" && (
          <Field
            label="Password" name="password" type="password" error={errors.password}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            hint={mode === "signup" ? "At least 8 characters." : undefined}
          />
        )}
        {problem && <p role="alert" className="font-medium text-[#8a2318]">{problem}</p>}
        {notice && <p role="status" className="font-medium text-teal">{notice}</p>}
        <Button type="submit" disabled={busy}>{busy ? "Please wait" : copy[mode].button}</Button>
      </form>
      {mode !== "reset" && (
        <Button variant="outline" disabled={busy} onClick={() => run(signInWithGoogle)} className="mt-3 w-full"><GoogleMark /> Continue with Google</Button>
      )}
      <div className="mt-4 flex flex-wrap justify-between gap-x-6">
        {mode === "signin" ? (
          <>
            <button type="button" className={textButton} onClick={() => change("signup")}>Create an account</button>
            <button type="button" className={textButton} onClick={() => change("reset")}>Forgot password?</button>
          </>
        ) : (
          <button type="button" className={textButton} onClick={() => change("signin")}>Back to sign in</button>
        )}
      </div>
    </section>
  );
}
