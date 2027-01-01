import { isEmail } from "@/lib/validation";

export const topics = ["A piece I like", "An order", "A custom request", "Something else"] as const;

export interface ContactMessage { name: string; email: string; topic: string; message: string }

/** Used by the form in the browser and again on the server. */
export const contactRules = {
  name: (v: string) => (!v ? "Please tell us your name." : v.length > 80 && "Please shorten your name."),
  email: (v: string) => (!isEmail(v) || v.length > 120 || /[<>",;]/.test(v)) && "Enter a full email address, like you@example.com.",
  message: (v: string) => (v.length < 10 ? "Please write at least 10 characters so we can help." : v.length > 3000 && "Please keep your message under 3,000 characters."),
};
