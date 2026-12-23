import type { ProductCardData } from "@/types";
import { cx } from "@/lib/utils";
import { ProductCard, ProductCardSkeleton } from "./ProductCard";

const grid = "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10 max-[339px]:grid-cols-1";
const cols = { 3: "md:grid-cols-3", 4: "md:grid-cols-4" } as const;

export function ProductGrid({ products, columns = 4, eagerCount = 0, headingLevel }: { products: ProductCardData[]; columns?: 3 | 4; eagerCount?: number; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className={cx(grid, cols[columns])}>
      {products.map((p, i) => (
        <li key={p.slug}><ProductCard product={p} eager={i < eagerCount} headingLevel={headingLevel} /></li>
      ))}
    </ul>
  );
}

export const ProductGridSkeleton = ({ count = 4 }: { count?: number }) => (
  <div className={cx(grid, cols[4])} role="status" aria-label="Loading">
    {Array.from({ length: count }, (_, i) => <ProductCardSkeleton key={i} />)}
  </div>
);
