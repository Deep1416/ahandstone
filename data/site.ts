/** Brand-wide configuration. Change values here, not in components. */
const envUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  name: "Anjanneya",
  tagline: "Handcrafted with Heart.",
  announcement: "Handcrafted Jewellery – For Everyday Magic",
  url: envUrl.replace(/\/$/, ""),
  locale: "en_IN",
  description:
    "Handmade jewellery from India, wire-wrapped and beaded by hand with natural stones and crystals. Bracelets, pendants, earrings and rings by Anjanneya.",
  // The opening hours are a PLACEHOLDER: confirm before launch.
  contact: {
    email: "anjanneyaa@gmail.com",
    phone: "+91 83055 65571",
    whatsapp: "+91 83055 65571",
    address: "Gwalior, Madhya Pradesh, India",
    hours: "Monday to Saturday, 10 am to 6 pm IST",
  },
  // Full profile URLs. Leave one empty to hide it; filled ones also go in the Organization structured data.
  social: {
    instagram: "https://www.instagram.com/thegirlwithpliers",
    facebook: "",
    pinterest: "",
  },
} as const;

/** Shipping rules in INR. Used by the cart, checkout, product pages and shipping policy. */
export const shipping = {
  flatRate: 80,
  freeAbove: 1499,
  dispatchDays: "2 to 4",
  deliveryDays: "4 to 7",
} as const;

export const returns = { windowDays: 7 } as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Specs Chains", href: "/shop/specs-chains" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
