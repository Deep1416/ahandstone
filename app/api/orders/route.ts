import { cleanUtr, detailRules, isUtr, ordersEnabled, type Order, type OrderDetails } from "@/lib/orders";
import { sendOrderReceived } from "@/lib/server/email";
import { listOrders, saveOrder, StoreError } from "@/lib/server/firestore";
import { createQuote, readQuote } from "@/lib/server/quote";
import { userId } from "@/lib/server/user";
import { bearer, fail, sameOrigin, tooMany } from "@/lib/server/request";

const RETRY = "We could not save your order just now. Your payment is not lost: wait a moment and try again, or contact us with your UPI reference.";

function readDetails(input: unknown) {
  const source = (input ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};
  const details = {} as OrderDetails;
  for (const field of Object.keys(detailRules) as (keyof OrderDetails)[]) {
    const value = (typeof source[field] === "string" ? source[field] : "").replace(/\s+/g, " ").trim();
    const message = detailRules[field](value);
    if (message) errors[field] = message;
    details[field] = value;
  }
  return { details, errors, valid: !Object.keys(errors).length };
}

/**
 * Two steps. `{ details, lines }` checks everything and returns a signed quote before the customer pays.
 * `{ details, quote, utr }` records the order after they have paid.
 */
export async function POST(request: Request) {
  const secret = process.env.ORDER_SECRET;
  if (!ordersEnabled || !secret) return fail("Online ordering is not open yet. Please contact us to order.", 503);
  if (!sameOrigin(request)) return fail("This request was not allowed.", 403);
  if (tooMany(request)) return fail("Too many attempts. Please wait a few minutes and try again.", 429);

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Something went wrong. Please try again.");
  const { details, errors, valid } = readDetails(body.details);
  if (!valid) return fail("Please check your details.", 422, { errors });

  if (body.utr === undefined) {
    const result = createQuote(body.lines, secret);
    return "problem" in result ? fail(result.problem, 409) : Response.json(result);
  }

  const utr = cleanUtr(String(body.utr));
  if (!isUtr(utr)) return fail("Enter the 12-digit UPI reference number.", 422);
  const quote = readQuote(body.quote, secret);
  if (!quote) return fail("This checkout has expired. If you have already paid, please contact us with your UPI reference.", 410);

  const { number, items, shipping, total } = quote;
  const order: Order = { number, items, shipping, total, utr, details, status: "checking", createdAt: new Date().toISOString() };
  try {
    await saveOrder(order, await userId(bearer(request)), secret);
  } catch (e) {
    if (e instanceof StoreError && e.status === 409) {
      return fail("An order with this UPI reference has already been received. If it is yours, check your email. Otherwise, check the number and try again.", 409);
    }
    console.error("Order could not be saved:", e instanceof Error ? e.message : "unknown error");
    return fail(RETRY, 502);
  }
  return Response.json({ number, emailed: await sendOrderReceived(order) }, { status: 201 });
}

/** Owner only. Firestore's rules check the token. */
export async function GET(request: Request) {
  const token = bearer(request);
  if (!token) return fail("Please sign in.", 401);
  try {
    return Response.json({ orders: await listOrders(token) }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    const denied = e instanceof StoreError && [401, 403].includes(e.status);
    return denied ? fail("This page is only for the shop owner.", 403) : fail("Orders could not be loaded. Please try again.", 502);
  }
}
