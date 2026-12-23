import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { CategorySlug, Product, ProductCardData } from "@/types";

/** Data access layer. Replace these bodies with API calls when a backend is ready. */
export const getProducts = () => products;
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getProductsByCategory = (slug: CategorySlug) => products.filter((p) => p.category === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

const byPopularity = (a: Product, b: Product) => b.popularity - a.popularity;
export const getBestSellers = (limit = 4) => products.filter((p) => p.bestSeller).sort(byPopularity).slice(0, limit);
export const getNewArrivals = (limit = 4) =>
  products.filter((p) => p.isNew).sort((a, b) => b.addedAt.localeCompare(a.addedAt)).slice(0, limit);

export const pickProducts = (slugs: string[]) => slugs.flatMap((slug) => getProduct(slug) ?? []);

/** Same stone or shared metal first, then the rest of the category. */
export function getRelatedProducts(product: Product, limit = 4) {
  const score = (p: Product) =>
    (p.category === product.category ? 3 : 0) +
    (p.stone === product.stone ? 4 : 0) +
    (p.materials.some((m) => product.materials.includes(m)) ? 1 : 0) +
    p.popularity / 200;
  return products.filter((p) => p.slug !== product.slug).sort((a, b) => score(b) - score(a)).slice(0, limit);
}

export const toCard = (p: Product): ProductCardData => ({
  slug: p.slug,
  name: p.name,
  category: p.category,
  price: p.price,
  compareAtPrice: p.compareAtPrice,
  summary: p.summary,
  materials: p.materials,
  stone: p.stone,
  image: p.images[0],
  hoverImage: p.images[1] ?? p.images[0],
  stock: p.stock,
  popularity: p.popularity,
  addedAt: p.addedAt,
  isNew: p.isNew,
});
