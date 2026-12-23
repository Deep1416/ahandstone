import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { shipping } from "@/data/site";
import { getProduct } from "@/lib/catalog";
import type { OrderItem, Quote } from "@/lib/orders";

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // No 0/O or 1/I/L, so numbers are easy to read out.
const MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const sign = (body: string, secret: string) => createHmac("sha256", secret).update(`quote:${body}`).digest();

/** Prices the cart from the catalogue, never from what the browser sent. */
export function createQuote(lines: unknown, secret: string): { quote: Quote; token: string } | { problem: string } {
  if (!Array.isArray(lines) || !lines.length || lines.length > 50) return { problem: "Your cart is empty." };
  const items: OrderItem[] = [];
  for (const line of lines as { slug?: unknown; quantity?: unknown }[]) {
    const product = typeof line?.slug === "string" ? getProduct(line.slug) : undefined;
    const quantity = Number(line?.quantity);
    if (!product || items.some((i) => i.slug === product.slug) || !Number.isInteger(quantity) || quantity < 1) {
      return { problem: "Something in your cart is no longer available. Please review your cart." };
    }
    if (quantity > product.stock) {
      return { problem: product.stock ? `Only ${product.stock} of ${product.name} left. Please update your cart.` : `${product.name} has sold out. Please remove it from your cart.` };
    }
    items.push({ slug: product.slug, name: product.name, quantity, price: product.price });
  }
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const cost = subtotal >= shipping.freeAbove ? 0 : shipping.flatRate;
  const number = `AH-${Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;
  const quote: Quote = { number, items, shipping: cost, total: subtotal + cost, at: Date.now() };
  const body = Buffer.from(JSON.stringify(quote)).toString("base64url");
  return { quote, token: `${body}.${sign(body, secret).toString("base64url")}` };
}

/** Returns the quote only if this server issued it, so a paid order is honoured even if prices change meanwhile. */
export function readQuote(token: unknown, secret: string): Quote | null {
  if (typeof token !== "string" || token.length > 20_000) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const expected = sign(body, secret);
  const given = Buffer.from(signature, "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const quote = JSON.parse(Buffer.from(body, "base64url").toString()) as Quote;
  return Date.now() - quote.at < MAX_AGE ? quote : null;
}
