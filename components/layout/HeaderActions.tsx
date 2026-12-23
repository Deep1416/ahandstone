"use client";
import { Heart, Search, ShoppingBag, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useState } from "react";
import { SearchBar } from "@/components/shop/SearchBar";
import { useUi } from "@/context/ui-store";
import { useWishlist } from "@/context/wishlist-store";
import { useCartDetails } from "@/hooks/useCartDetails";
import { useDialog } from "@/hooks/useDialog";
import { useHydrated } from "@/hooks/useHydrated";

const iconButton = "relative grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-cream hover:text-teal lg:size-12";
const icon = "size-[1.6rem] stroke-[1.5] lg:size-[1.85rem]";

const Count = ({ value }: { value: number }) => (
  <span aria-hidden="true" className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-teal px-1 text-xs font-semibold leading-none text-cream">
    {value}
  </span>
);

export function HeaderActions() {
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const dialog = useDialog(searchOpen, closeSearch);
  const setCartOpen = useUi((s) => s.setCartOpen);
  const hydrated = useHydrated();
  const cartCount = useCartDetails().count;
  const wishCount = useWishlist((s) => s.slugs.length);
  const cart = hydrated ? cartCount : 0;
  const wishes = hydrated ? wishCount : 0;

  return (
    <div className="flex items-center lg:gap-1">
      <button type="button" className={iconButton} aria-label="Search" onClick={() => setSearchOpen(true)}>
        <Search className={icon} />
      </button>
      <Link href="/account" className={`${iconButton} hidden! sm:grid!`} aria-label="Account">
        <UserRound className={icon} />
      </Link>
      <Link href="/wishlist" className={`${iconButton} hidden! sm:grid!`} aria-label={`Wishlist, ${wishes} saved`}>
        <Heart className={icon} />
        {wishes > 0 && <Count value={wishes} />}
      </Link>
      <button type="button" className={iconButton} aria-label={`Open cart, ${cart} ${cart === 1 ? "item" : "items"}`} aria-haspopup="dialog" onClick={() => setCartOpen(true)}>
        <ShoppingBag className={icon} />
        <Count value={cart} />
      </button>

      <dialog {...dialog} className="sheet-top" aria-label="Search the shop">
        <div className="wrap flex items-start gap-2 py-5 sm:py-8">
          {searchOpen && <SearchBar autoFocus onNavigate={closeSearch} className="mx-auto max-w-3xl flex-1" />}
          <button type="button" onClick={closeSearch} className={iconButton} aria-label="Close search">
            <X className={icon} />
          </button>
        </div>
      </dialog>
    </div>
  );
}
