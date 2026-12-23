import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mukta, Sacramento } from "next/font/google";
import type { ReactNode } from "react";
import { CookieNotice } from "@/components/analytics/CookieNotice";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Providers } from "@/components/layout/Providers";
import { Toaster } from "@/components/layout/Toaster";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";
import { getProducts, toCard } from "@/lib/catalog";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import "./globals.css";

// Downloaded at build time and served from this domain; no requests to Google at runtime.
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600"], display: "swap" });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
const sacramento = Sacramento({ variable: "--font-sacramento", subsets: ["latin"], weight: "400", display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#174b47" };

const catalog = Object.fromEntries(getProducts().map((p) => [p.slug, toCard(p)]));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${cormorant.variable} ${mukta.variable} ${sacramento.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
        <a href="#main" className="sr-only z-50 rounded-full bg-teal px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Providers catalog={catalog}>
          <AnnouncementBar />
          <Navbar />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <Footer />
          <CartDrawer />
          <Toaster />
          <CookieNotice />
        </Providers>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </body>
    </html>
  );
}
