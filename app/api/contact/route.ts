import { contactRules, topics } from "@/lib/contact";
import { sendContactMessage } from "@/lib/server/email";
import { emailEnabled } from "@/lib/server/email-enabled";
import { fail, sameOrigin, tooMany } from "@/lib/server/request";

/** Emails a contact form message to the shop. Nothing is stored. */
export async function POST(request: Request) {
  if (!emailEnabled) return fail("This form is not switched on yet, so your message was not sent.", 503);
  if (!sameOrigin(request)) return fail("This request was not allowed.", 403);
  if (tooMany(request, 5, undefined, "contact")) return fail("Too many messages in a short time. Please wait a few minutes and try again.", 429);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please try again.");
  // People never see the "website" field, so only automated spam fills it in.
  if (body.website) return fail("Your message could not be sent.");

  const text = (key: string) => (typeof body[key] === "string" ? (body[key] as string) : "").trim();
  const line = (key: string) => text(key).replace(/\s+/g, " ");
  const message = { name: line("name"), email: line("email"), topic: topics.find((t) => t === body.topic) ?? "Something else", message: text("message") };
  const errors = Object.fromEntries(
    (Object.keys(contactRules) as (keyof typeof contactRules)[]).map((key) => [key, contactRules[key](message[key])]).filter(([, problem]) => problem),
  );
  if (Object.keys(errors).length) return fail("Please check your details.", 422, { errors });

  return (await sendContactMessage(message)) ? Response.json({ sent: true }) : fail("Your message could not be sent just now.", 502);
}
