export type CategorySlug = "bracelets" | "pendants" | "chains" | "earrings" | "rings" | "rakhis";
export type Material = "Brass" | "Copper" | "Silver" | "Cotton thread";

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  /** Selling price in INR. */
  price: number;
  /** Original price in INR, present only when the piece is on offer. */
  compareAtPrice?: number;
  /** One-line summary for cards and search. */
  summary: string;
  /** Unique long-form copy, one entry per paragraph. */
  description: string[];
  materials: Material[];
  materialNote: string;
  stone: string;
  stoneNote: string;
  dimensions: { label: string; value: string }[];
  images: ProductImage[];
  stock: number;
  /** Higher is more popular. Demo ranking until real sales data is connected. */
  popularity: number;
  /** ISO date the piece was added. */
  addedAt: string;
  bestSeller?: boolean;
  isNew?: boolean;
  seo: { title: string; description: string };
}

/** The slice of a product that client components need. Keeps page payloads small. */
export interface ProductCardData {
  slug: string;
  name: string;
  category: CategorySlug;
  price: number;
  compareAtPrice?: number;
  summary: string;
  materials: Material[];
  stone: string;
  image: ProductImage;
  hoverImage: ProductImage;
  stock: number;
  popularity: number;
  addedAt: string;
  isNew?: boolean;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  singular: string;
  heading: string;
  intro: string;
  image: ProductImage;
  guide: { heading: string; body: string }[];
  relatedArticles: string[];
  seo: { title: string; description: string };
}

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export interface Article {
  slug: string;
  title: string;
  topic: string;
  excerpt: string;
  image: ProductImage;
  publishedAt: string;
  readingMinutes: number;
  /** Paragraph text supports inline links written as [label](/path). */
  body: ArticleBlock[];
  relatedProducts: string[];
  relatedCategory: CategorySlug;
  seo: { title: string; description: string };
}

export interface Faq {
  question: string;
  answer: string;
  group: "Orders & shipping" | "Our jewellery" | "Care & returns";
}

export interface CartLine {
  slug: string;
  quantity: number;
}

export type SortKey = "popular" | "newest" | "price-asc" | "price-desc";

export interface Filters {
  query: string;
  categories: CategorySlug[];
  materials: Material[];
  stones: string[];
  maxPrice: number;
  sort: SortKey;
}
