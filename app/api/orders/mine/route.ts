import { listOrdersFor } from "@/lib/server/firestore";
import { bearer, fail } from "@/lib/server/request";
import { userId } from "@/lib/server/user";

/** The signed-in customer's own orders. Firestore's rules check this again. */
export async function GET(request: Request) {
  const token = bearer(request);
  const uid = await userId(token);
  if (!token || !uid) return fail("Please sign in again to see your orders.", 401);
  try {
    return Response.json({ orders: await listOrdersFor(uid, token) }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return fail("Your orders could not be loaded. Please try again.", 502);
  }
}
