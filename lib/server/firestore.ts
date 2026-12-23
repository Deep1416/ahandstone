import "server-only";
import type { Order, OrderStatus } from "@/lib/orders";

/**
 * Firestore over REST. There is no service account: new orders carry ORDER_SECRET, whose hash is in the security
 * rules, and owner actions use the owner's own sign-in token. Firestore's rules make every access decision.
 */
const emulator = process.env.FIRESTORE_EMULATOR_HOST;
const root = `projects/${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}/databases/(default)/documents`;
const base = `${emulator ? `http://${emulator}` : "https://firestore.googleapis.com"}/v1/${root}`;

type Value =
  | { stringValue: string } | { integerValue: string } | { timestampValue: string }
  | { arrayValue: { values?: Value[] } } | { mapValue: { fields?: Record<string, Value> } };

const encode = (v: unknown): Value => {
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (typeof v === "number") return { integerValue: String(Math.round(v)) };
  if (Array.isArray(v)) return { arrayValue: { values: v.map(encode) } };
  if (v && typeof v === "object") return { mapValue: { fields: encodeFields(v) } };
  return { stringValue: String(v ?? "") };
};
const encodeFields = (o: object) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, encode(v)]));

const decode = (v: Value): unknown => {
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("timestampValue" in v) return v.timestampValue;
  if ("arrayValue" in v) return (v.arrayValue.values ?? []).map(decode);
  return decodeFields(v.mapValue?.fields);
};
const decodeFields = (f: Record<string, Value> = {}): Record<string, unknown> =>
  Object.fromEntries(Object.entries(f).map(([k, v]) => [k, decode(v)]));

function toOrder(doc: { name: string; fields: Record<string, Value> }): Order {
  const data = decodeFields(doc.fields);
  delete data.key;
  return { ...data, utr: doc.name.split("/").pop() } as unknown as Order;
}

export class StoreError extends Error {
  constructor(public status: number) {
    super(`Firestore responded with ${status}`);
  }
}

async function call(url: string, method: string, body?: unknown, token?: string) {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json", ...(token && { Authorization: `Bearer ${token}` }) },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new StoreError(response.status);
  return response.json();
}

/** The payment reference is the document ID, so the same reference can never create two orders. */
export const saveOrder = ({ utr, createdAt, ...order }: Order, key: string) =>
  call(`${base}/orders?documentId=${utr}&key=${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`, "POST", {
    fields: encodeFields({ ...order, createdAt: new Date(createdAt), key }),
  });

export async function listOrders(token: string): Promise<Order[]> {
  const rows = await call(`${base}:runQuery`, "POST", {
    structuredQuery: { from: [{ collectionId: "orders" }], orderBy: [{ field: { fieldPath: "createdAt" }, direction: "DESCENDING" }], limit: 200 },
  }, token);
  return rows.flatMap((r: { document?: Parameters<typeof toOrder>[0] }) => (r.document ? [toOrder(r.document)] : []));
}

export const getOrder = async (utr: string, token: string) => toOrder(await call(`${base}/orders/${utr}`, "GET", undefined, token));

export const setStatus = async (utr: string, status: OrderStatus, token: string) =>
  toOrder(await call(`${base}/orders/${utr}?updateMask.fieldPaths=status&currentDocument.exists=true`, "PATCH", { fields: encodeFields({ status }) }, token));
