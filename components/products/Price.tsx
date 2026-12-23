import { cx, discountPercent, formatPrice } from "@/lib/utils";

export function Price({ price, compareAtPrice, large }: { price: number; compareAtPrice?: number; large?: boolean }) {
  const off = discountPercent(price, compareAtPrice);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className={cx("font-semibold text-ink", large ? "text-3xl" : "text-lg")}>{formatPrice(price)}</span>
      {off > 0 && compareAtPrice && (
        <>
          <s className={cx("text-brown-deep", large ? "text-lg" : "text-[0.95rem]")}>
            <span className="sr-only">Original price </span>
            {formatPrice(compareAtPrice)}
          </s>
          {large && <span className="font-semibold text-teal">{off}% off</span>}
        </>
      )}
    </p>
  );
}
