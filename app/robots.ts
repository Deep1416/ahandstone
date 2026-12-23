import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Cart, checkout, wishlist, search and account carry a `noindex` tag. They are not blocked here,
 * because crawlers must be able to load a page to see that tag.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: absoluteUrl("/sitemap.xml") };
}
