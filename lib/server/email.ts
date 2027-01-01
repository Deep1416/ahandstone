import "server-only";
import nodemailer from "nodemailer";
import { shipping, site } from "@/data/site";
import type { ContactMessage } from "@/lib/contact";
import type { Order } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";

const user = process.env.GMAIL_USER;
const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
const owner = process.env.OWNER_EMAIL;

/** SMTP_URL is for local testing. Real mail goes through Gmail with an app password. */
const transport = process.env.SMTP_URL
  ? nodemailer.createTransport(process.env.SMTP_URL)
  : user && password
    ? nodemailer.createTransport({ service: "gmail", auth: { user, pass: password }, connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12000 })
    : null;

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Block = string | { rows: [string, string][] };

/** Builds matching HTML and plain-text versions, escaping everything a customer typed. */
function compose(heading: string, blocks: Block[]) {
  const html = blocks
    .map((b) =>
      typeof b === "string"
        ? `<p style="margin:0 0 16px">${escape(b)}</p>`
        : `<table role="presentation" width="100%" style="border-collapse:collapse;margin:0 0 16px">${b.rows
            .map(([k, v]) => `<tr><td style="padding:7px 12px 7px 0;border-top:1px solid #cdb595;vertical-align:top">${escape(k)}</td><td style="padding:7px 0;border-top:1px solid #cdb595;text-align:right">${escape(v)}</td></tr>`)
            .join("")}</table>`,
    )
    .join("");
  return {
    html: `<div style="background:#ead7be;padding:24px 12px"><div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;padding:28px;font:16px/1.6 Arial,sans-serif;color:#302820"><p style="margin:0 0 20px;font:600 22px Georgia,serif;color:#76543a">${site.name}</p><h1 style="margin:0 0 16px;font:600 26px/1.2 Georgia,serif;color:#174b47">${escape(heading)}</h1>${html}</div></div>`,
    text: [heading, ...blocks.map((b) => (typeof b === "string" ? b : b.rows.map(([k, v]) => `${k}: ${v}`).join("\n")))].join("\n\n"),
  };
}

const itemRows = (o: Order): Block => ({
  rows: [
    ...o.items.map((i): [string, string] => [`${i.name} × ${i.quantity}`, formatPrice(i.price * i.quantity)]),
    ["Shipping", o.shipping ? formatPrice(o.shipping) : "Free"],
    ["Total", formatPrice(o.total)],
  ],
});
const address = ({ details: d }: Order) => `${d.name}, ${d.address}, ${d.city}, ${d.state} ${d.pin}`;

async function send(to: string | undefined, subject: string, body: { html: string; text: string }, replyTo?: string) {
  if (!transport || !to) return false;
  try {
    await transport.sendMail({ from: { name: site.name, address: user ?? "shop@localhost" }, to: { name: "", address: to }, replyTo, subject, ...body });
    return true;
  } catch (e) {
    console.error("Email failed:", (e as { code?: string }).code ?? "unknown error");
    return false;
  }
}

/** Goes to the shop's public address. Replying in Gmail writes back to the customer. */
export const sendContactMessage = (m: ContactMessage) =>
  send(site.contact.email, `Website message from ${m.name}: ${m.topic}`, compose("New message from your website", [
    { rows: [["Name", m.name], ["Email", m.email], ["About", m.topic]] },
    ...m.message.split(/\n+/).filter((part) => part.trim()),
    "To answer, just reply to this email.",
  ]), m.email);

/** Resolves to whether the customer's copy was accepted for delivery. */
export async function sendOrderReceived(o: Order) {
  const [customer] = await Promise.all([
    send(o.details.email, `Order ${o.number} received`, compose("We have your order", [
      `Thank you, ${o.details.name}. Your order number is ${o.number}.`,
      `We are now checking your payment of ${formatPrice(o.total)} (UPI reference ${o.utr}). We will email you again as soon as it is confirmed.`,
      itemRows(o),
      `Delivering to: ${address(o)}`,
      "If anything looks wrong, just reply to this email.",
    ]), owner),
    send(owner, `New order ${o.number}: check payment of ${formatPrice(o.total)}`, compose("New order to check", [
      `Look for ${formatPrice(o.total)} with UPI reference ${o.utr} in your bank or UPI app. Do not send the order until the money is there.`,
      itemRows(o),
      { rows: [["Name", o.details.name], ["Phone", o.details.phone], ["Email", o.details.email], ["Address", address(o)], ...(o.details.gift ? [["Gift note", o.details.gift] as [string, string]] : [])] },
      `Then mark it as paid here: ${site.url}/admin/orders`,
    ]), o.details.email),
  ]);
  return customer;
}

export const sendPaymentConfirmed = (o: Order) =>
  send(o.details.email, `Payment confirmed for order ${o.number}`, compose("Your payment is confirmed", [
    `Thank you, ${o.details.name}. We have received ${formatPrice(o.total)} for order ${o.number}.`,
    `We will pack it within ${shipping.dispatchDays} working days. Delivery usually takes a further ${shipping.deliveryDays} working days.`,
    itemRows(o),
    `Delivering to: ${address(o)}`,
  ]), owner);
