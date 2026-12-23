import Image from "next/image";
import Link from "next/link";
import type { ProductCardData } from "@/types";
import { discountPercent } from "@/lib/utils";
import { Price } from "./Price";
import { QuickAdd } from "./QuickAdd";
import { WishlistButton } from "./WishlistButton";

const SIZES = "(min-width: 1280px) 290px, (min-width: 1024px) 23vw, (min-width: 640px) 31vw, 46vw";

export function ProductCard({ product, eager, headingLevel: Heading = "h3" }: { product: ProductCardData; eager?: boolean; headingLevel?: "h2" | "h3" }) {
  const off = discountPercent(product.price, product.compareAtPrice);
  const badge = product.stock === 0 ? "Sold out" : off ? `${off}% off` : product.isNew ? "New" : null;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-square overflow-hidden rounded-card bg-cream shadow-card">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={SIZES}
          loading={eager ? "eager" : "lazy"}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <Image
          src={product.hoverImage.src}
          alt=""
          fill
          sizes={SIZES}
          loading="lazy"
          className="hidden object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block"
        />
        {badge && <span className="absolute left-2 top-2 z-10 rounded-full bg-cream/95 px-3 py-1 text-sm font-medium leading-tight text-teal sm:left-3 sm:top-3">{badge}</span>}
        <WishlistButton slug={product.slug} name={product.name} className="absolute right-2 top-2 z-10 sm:right-3 sm:top-3" />
        <QuickAdd product={product} />
      </div>
      <div className="flex flex-1 flex-col px-0.5 pt-3">
        <Heading className="text-[1.3rem] sm:text-2xl">
          <Link href={`/product/${product.slug}`} className="after:absolute after:inset-0 after:rounded-card hover:underline hover:decoration-1 hover:underline-offset-4">
            {product.name}
          </Link>
        </Heading>
        <p className="mb-1 text-[0.95rem] text-brown-deep">{product.stone}</p>
        <div className="mt-auto"><Price price={product.price} compareAtPrice={product.compareAtPrice} /></div>
      </div>
    </article>
  );
}

export const ProductCardSkeleton = () => (
  <div aria-hidden="true">
    <div className="aspect-square animate-shimmer rounded-card bg-cream" />
    <div className="mt-3 h-6 w-4/5 animate-shimmer rounded bg-cream" />
    <div className="mt-2 h-5 w-2/5 animate-shimmer rounded bg-cream" />
  </div>
);
