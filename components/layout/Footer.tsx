import { CookieSettings } from "@/components/analytics/CookieNotice";
import { ordersEnabled } from "@/lib/orders";
import Image from "next/image";
import Link from "next/link";
import { FacebookIcon, HeartFlourish, InstagramIcon, PinterestIcon } from "@/components/ui/icons";
import { categories } from "@/data/nav-categories";
import { site } from "@/data/site";

const columns = [
  { title: "Shop", links: [{ name: "All jewellery", href: "/shop" }, ...categories] },
  {
    title: "About",
    links: [
      { name: "Our story", href: "/about" },
      { name: "Journal", href: "/journal" },
      { name: "Contact", href: "/contact" },
      { name: "My account", href: "/account" },
      { name: "Wishlist", href: "/wishlist" },
    ],
  },
  {
    title: "Help",
    links: [
      { name: "FAQ", href: "/faq" },
      { name: "Shipping policy", href: "/shipping-policy" },
      { name: "Return policy", href: "/return-policy" },
      { name: "Privacy policy", href: "/privacy-policy" },
      { name: "Terms and conditions", href: "/terms-and-conditions" },
    ],
  },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Pinterest", href: site.social.pinterest, Icon: PinterestIcon },
];

export const Footer = () => (
  <footer className="on-teal bg-teal text-cream">
    <div className="wrap flex items-end justify-between gap-4 border-b border-teal-light/30 pt-8 sm:pt-10">
      <p className="flex flex-1 flex-wrap items-center justify-center gap-x-6 pb-8 font-script text-[2.6rem] leading-tight sm:pb-10 sm:text-6xl lg:text-7xl">
        Handcrafted with Heart
        <HeartFlourish className="hidden w-32 md:block lg:w-44" />
      </p>
      <Image src="/images/brand/sparrow.svg" alt="" width={248} height={192} className="hidden w-40 shrink-0 md:block lg:w-52" />
    </div>
    <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:py-16">
      <div className="max-w-sm">
        <p className="font-serif text-3xl font-semibold">{site.name}</p>
        <p className="mt-3 text-cream/90">Handmade jewellery from India, made one piece at a time with natural stones, honest metals and a fondness for sparrows.</p>
        <ul className="mt-5 flex gap-2">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} className="grid size-11 place-items-center rounded-full border border-teal-light/50 transition-colors hover:bg-cream hover:text-teal">
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="grid grid-cols-2 gap-8 sm:contents">
        {columns.map((col) => (
          <nav key={col.title} aria-label={`${col.title} links`}>
            <h2 className="text-xl text-cream">{col.title}</h2>
            <ul className="mt-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-cream/90 underline-offset-4 hover:text-white hover:underline sm:min-h-9">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </div>
    <div className="border-t border-teal-light/30">
      <div className="wrap flex flex-col gap-1 py-5 pb-24 text-sm text-cream/85 sm:flex-row sm:justify-between lg:pb-5">
        <span>© 2026 {site.name}. All rights reserved.</span>
        {!ordersEnabled && <span>Demo storefront: products, prices and orders are samples.</span>}
        <CookieSettings />
      </div>
    </div>
  </footer>
);
