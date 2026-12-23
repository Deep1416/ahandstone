import { useCookieChoice } from "@/context/cookie-store";

const id = (process.env.NEXT_PUBLIC_GA_ID ?? "").trim();
/** Off until a Google Analytics Measurement ID is set. */
export const analyticsEnabled = /^G-[A-Z0-9]{4,}$/.test(id);

type GaWindow = Window & { dataLayer?: unknown[] } & Record<`ga-disable-${string}`, boolean | undefined>;

const gtag: (...args: unknown[]) => void = function () {
  // Google's script only understands the raw `arguments` object, not an array.
  // eslint-disable-next-line prefer-rest-params
  (window as unknown as GaWindow).dataLayer?.push(arguments);
};

const allowed = () => analyticsEnabled && useCookieChoice.getState().choice === "yes" && !location.pathname.startsWith("/admin");

/** Loads Google Analytics once, and only after the visitor has accepted. */
export function startAnalytics() {
  if (!allowed()) return;
  const w = window as unknown as GaWindow;
  w[`ga-disable-${id}`] = false;
  if (w.dataLayer) return;
  w.dataLayer = [];
  gtag("js", new Date());
  gtag("config", id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}

/** Stops tracking and removes Google Analytics cookies. */
export function stopAnalytics() {
  if (!analyticsEnabled) return;
  (window as unknown as GaWindow)[`ga-disable-${id}`] = true;
  const parts = location.hostname.split(".");
  const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => /^_ga/.test(n))) {
    for (const domain of domains) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
  }
}

interface Item { slug: string; name: string; price: number; quantity?: number; category?: string }

/** Shop events in Google's standard format. Never pass customer details here. */
export function track(event: "view_item" | "add_to_cart" | "begin_checkout" | "purchase", items: Item[], extra: { value?: number; shipping?: number; transaction_id?: string } = {}) {
  if (!items.length || !allowed()) return;
  startAnalytics();
  gtag("event", event, {
    currency: "INR",
    value: items.reduce((sum, i) => sum + i.price * (i.quantity ?? 1), 0),
    items: items.map((i) => ({ item_id: i.slug, item_name: i.name, price: i.price, quantity: i.quantity ?? 1, ...(i.category && { item_category: i.category }) })),
    ...extra,
  });
}
