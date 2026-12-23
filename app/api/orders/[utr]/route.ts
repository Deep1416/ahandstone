import { isUtr } from "@/lib/orders";
import { sendPaymentConfirmed } from "@/lib/server/email";
import { getOrder, setStatus, StoreError } from "@/lib/server/firestore";
import { bearer, fail, sameOrigin } from "@/lib/server/request";

/** Owner only: `paid` (emails the customer), `not-received`, or `resend` the confirmation email. */
export async function PATCH(request: Request, { params }: { params: Promise<{ utr: string }> }) {
  const { utr } = await params;
  const token = bearer(request);
  if (!token) return fail("Please sign in.", 401);
  if (!sameOrigin(request) || !isUtr(utr)) return fail("This request was not allowed.", 403);
  const action = (await request.json().catch(() => null))?.action;
  try {
    if (action === "not-received") return Response.json({ order: await setStatus(utr, "not-received", token) });
    if (action !== "paid" && action !== "resend") return fail("Unknown action.");
    const current = await getOrder(utr, token);
    if (action === "resend" && current.status !== "paid") return fail("Mark this order as paid first.", 409);
    if (action === "paid" && current.status === "paid") return Response.json({ order: current });
    const order = action === "paid" ? await setStatus(utr, "paid", token) : current;
    return Response.json({ order, emailed: await sendPaymentConfirmed(order) });
  } catch (e) {
    const denied = e instanceof StoreError && [401, 403].includes(e.status);
    return denied ? fail("This page is only for the shop owner.", 403) : fail("That did not work. Please try again.", 502);
  }
}
