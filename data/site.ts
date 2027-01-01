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
  // The phone number is real. Email, address and hours are PLACEHOLDERS: replace before launch.
  contact: {
    email: "hello@anjanneya.example",
    phone: "+91 83055 65571",
    address: "Studio address to be added, India",
    hours: "Monday to Saturday, 10 am to 6 pm IST",
  },
  // PLACEHOLDERS: these open each network's home page. Replace with your profile URLs and set
  // `verified` to true so they are also published in the Organization structured data.
  social: {
    verified: false,
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    pinterest: "https://www.pinterest.com/",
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
