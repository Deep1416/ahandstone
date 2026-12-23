import type { Metadata } from "next";
import { site } from "@/data/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  publishedTime?: string;
  /** Utility pages: keep out of the index but let crawlers follow links. */
  noindex?: boolean;
  /** Use the title exactly as given, without the brand suffix. */
  absoluteTitle?: boolean;
}

export const absoluteUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;

/** Single source for title, description, canonical, Open Graph and Twitter tags. */
export function pageMetadata({ title, description, path, image, type = "website", publishedTime, noindex, absoluteTitle }: PageMeta): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const og = image
    ? { url: image.src, alt: image.alt }
    : { url: "/images/brand/og.jpg", width: 1200, height: 630, alt: `${site.name}, ${site.tagline}` };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      images: [og],
      ...(type === "article" ? { type, publishedTime } : { type }),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [og.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
