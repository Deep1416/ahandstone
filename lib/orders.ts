import { firebaseEnabled } from "@/lib/firebase";
import { isEmail, isIndianPhone, isPinCode } from "@/lib/validation";

export const upi = {
  id: (process.env.NEXT_PUBLIC_UPI_ID ?? "").trim(),
  name: (process.env.NEXT_PUBLIC_UPI_NAME ?? "").trim() || "AHandstone",
};

/** Real QR orders. Without a UPI ID and Firebase keys the checkout stays a demo. */
export const ordersEnabled = Boolean(upi.id && firebaseEnabled);

export interface OrderDetails {
  email: string;
  phone: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  gift: string;
}
export interface OrderItem { slug: string; name: string; quantity: number; price: number }
export type OrderStatus = "checking" | "paid" | "not-received";
export const statusLabels: Record<OrderStatus, string> = { checking: "Payment being checked", paid: "Paid", "not-received": "Payment not found" };
const when = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });
export const orderWhen = (date: string) => when.format(new Date(date));

/** What the customer agreed to pay. Signed by the server before the QR code is shown. */
export interface Quote { number: string; items: OrderItem[]; shipping: number; total: number; at: number }
export interface Order extends Omit<Quote, "at"> {
  utr: string;
  status: OrderStatus;
  createdAt: string;
  details: OrderDetails;
}

const required = (label: string, max: number) => (v: string) =>
  !v ? `Please enter your ${label}.` : v.length > max && `Please shorten your ${label}.`;

/** Used by the form in the browser and again on the server. */
export const detailRules: Record<keyof OrderDetails, (v: string) => string | false> = {
  email: (v) => (!isEmail(v) || v.length > 120 || /[<>",;]/.test(v)) && "Enter a full email address, like you@example.com.",
  phone: (v) => !isIndianPhone(v) && "Enter a 10-digit Indian mobile number.",
  name: required("full name", 80),
  address: required("address", 300),
  city: required("city", 60),
  state: required("state", 60),
  pin: (v) => !isPinCode(v) && "Enter a 6-digit PIN code.",
  gift: (v) => v.length > 240 && "Please keep the gift note under 240 characters.",
};

export const cleanUtr = (value: string) => value.replace(/[\s-]/g, "");
export const isUtr = (value: string) => /^\d{12}$/.test(value);

/** Standard UPI payment link. The amount and order number are filled in for the customer. */
export function upiLink(quote: Pick<Quote, "number" | "total">) {
  const part = encodeURIComponent;
  return `upi://pay?pa=${part(upi.id).replace("%40", "@")}&pn=${part(upi.name)}&am=${quote.total.toFixed(2)}&cu=INR&tn=${part(quote.number)}`;
}
