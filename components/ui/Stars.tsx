import { Star } from "lucide-react";
import { cx } from "@/lib/utils";

export const Stars = ({ rating, className }: { rating: number; className?: string }) => (
  <p className={cx("flex gap-0.5", className)} role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cx("size-4 text-brown", n <= rating && "fill-brown")} />)}
  </p>
);
