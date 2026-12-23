import { returns, shipping, site } from "@/data/site";
import type { Article, Faq, Product } from "@/types";
import { absoluteUrl } from "./seo";

/** JSON-LD builders. Only facts present in the data files are emitted: no ratings, no invented fields. */
const ORG_ID = `${site.url}/#organization`;

export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "OnlineStore"],
  "@id": ORG_ID,
  name: site.name,
  slogan: site.tagline,
  description: site.description,
  url: site.url,
  logo: absoluteUrl("/images/brand/logo.png"),
  image: absoluteUrl("/images/brand/og.jpg"),
  ...(site.social.verified ? { sameAs: [site.social.instagram, site.social.facebook, site.social.pinterest] } : {}),
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${site.url}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const productSchema = (p: Product, categoryName: string) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": `${absoluteUrl(`/product/${p.slug}`)}#product`,
  name: p.name,
  description: p.description.join(" "),
  sku: p.id,
  category: categoryName,
  material: [...p.materials, p.stone].join(", "),
  image: p.images.map((i) => absoluteUrl(i.src)),
  brand: { "@type": "Brand", name: site.name },
  offers: {
    "@type": "Offer",
    url: absoluteUrl(`/product/${p.slug}`),
    price: p.price,
    priceCurrency: "INR",
    itemCondition: "https://schema.org/NewCondition",
    availability: `https://schema.org/${p.stock > 0 ? "InStock" : "OutOfStock"}`,
    seller: { "@id": ORG_ID },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: p.price >= shipping.freeAbove ? 0 : shipping.flatRate, currency: "INR" },
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "IN" },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "IN",
      ...(p.category === "rakhis"
        ? { returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted" }
        : { returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: returns.windowDays }),
    },
  },
});

export const articleSchema = (a: Article) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: a.title,
  description: a.seo.description,
  image: [absoluteUrl(a.image.src)],
  datePublished: a.publishedAt,
  articleSection: a.topic,
  inLanguage: "en-IN",
  mainEntityOfPage: absoluteUrl(`/journal/${a.slug}`),
  author: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url },
  publisher: { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url },
});

export const faqSchema = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const itemListSchema = (items: Product[], path: string) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  url: absoluteUrl(path),
  numberOfItems: items.length,
  itemListElement: items.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: absoluteUrl(`/product/${p.slug}`) })),
});
