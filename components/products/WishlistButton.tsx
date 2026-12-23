"use client";
import { Heart } from "lucide-react";
import { useUi } from "@/context/ui-store";
import { useWishlist } from "@/context/wishlist-store";
import { useHydrated } from "@/hooks/useHydrated";
import { cx } from "@/lib/utils";

export function WishlistButton({ slug, name, className, withLabel }: { slug: string; name: string; className?: string; withLabel?: boolean }) {
  const toggle = useWishlist((s) => s.toggle);
  const saved = useWishlist((s) => s.slugs.includes(slug));
  const hydrated = useHydrated();
  const toast = useUi((s) => s.toast);
  const active = hydrated && saved;

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`${name}: save to wishlist`}
      onClick={() => (toggle(slug) ? toast("Saved to your wishlist", { label: "View", href: "/wishlist" }) : toast("Removed from your wishlist"))}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-full text-teal transition-colors",
        withLabel ? "min-h-12 border border-teal px-5 font-medium hover:bg-cream" : "size-11 bg-cream/95 hover:bg-white",
        className,
      )}
    >
      <Heart className={cx("size-5 transition-transform duration-200", active && "scale-110 fill-teal")} />
      {withLabel && (active ? "Saved" : "Save")}
    </button>
  );
}
