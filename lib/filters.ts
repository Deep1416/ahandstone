import type { CategorySlug, Filters, Material, ProductCardData, SortKey } from "@/types";

export const PRICE_CEILING = 3000;

export const sortOptions: { value: SortKey; label: string }[] = [
  { value: "popular", label: "Most popular" },
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

export const defaultFilters: Filters = {
  query: "",
  categories: [],
  materials: [],
  stones: [],
  maxPrice: PRICE_CEILING,
  sort: "popular",
};

const comparators: Record<SortKey, (a: ProductCardData, b: ProductCardData) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  newest: (a, b) => b.addedAt.localeCompare(a.addedAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

/** Matches every word of the query against name, stone, category, material and summary. */
export function searchProducts(products: ProductCardData[], query: string) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return products;
  return products.filter((p) => {
    const text = [p.name, p.stone, p.category, p.summary, ...p.materials].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

export function applyFilters(products: ProductCardData[], f: Filters) {
  return searchProducts(products, f.query)
    .filter(
      (p) =>
        (!f.categories.length || f.categories.includes(p.category)) &&
        (!f.materials.length || f.materials.some((m) => p.materials.includes(m))) &&
        (!f.stones.length || f.stones.includes(p.stone)) &&
        (f.maxPrice >= PRICE_CEILING || p.price <= f.maxPrice),
    )
    .sort(comparators[f.sort]);
}

export const activeFilterCount = (f: Filters) =>
  f.categories.length + f.materials.length + f.stones.length + (f.maxPrice < PRICE_CEILING ? 1 : 0);

const list = (value: string | null) => (value ? value.split(",").filter(Boolean) : []);

export function filtersFromParams(params: URLSearchParams): Filters {
  const sort = params.get("sort") as SortKey;
  const max = Number(params.get("max"));
  return {
    query: params.get("q") ?? "",
    categories: list(params.get("category")) as CategorySlug[],
    materials: list(params.get("material")) as Material[],
    stones: list(params.get("stone")),
    maxPrice: max > 0 && max < PRICE_CEILING ? max : PRICE_CEILING,
    sort: sort in comparators ? sort : "popular",
  };
}

export function filtersToParams(f: Filters) {
  const params = new URLSearchParams();
  if (f.query.trim()) params.set("q", f.query);
  if (f.categories.length) params.set("category", f.categories.join(","));
  if (f.materials.length) params.set("material", f.materials.join(","));
  if (f.stones.length) params.set("stone", f.stones.join(","));
  if (f.maxPrice < PRICE_CEILING) params.set("max", String(f.maxPrice));
  if (f.sort !== "popular") params.set("sort", f.sort);
  return params.toString();
}
