"use client";
import { ChevronDown, Heart, Menu, UserRound, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { categories } from "@/data/nav-categories";
import { mainNav } from "@/data/site";
import { useDialog } from "@/hooks/useDialog";
import { cx } from "@/lib/utils";
import { isActive } from "./NavLinks";

/** Categories with their own row in the menu are not repeated under Shop. */
const shopLinks = [{ name: "All jewellery", href: "/shop" }, ...categories.filter((c) => !mainNav.some((item) => item.href === c.href))];

const row = "flex min-h-14 w-full items-center justify-between border-b border-line font-serif text-2xl font-semibold text-ink";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(true);
  const close = useCallback(() => setOpen(false), []);
  const dialog = useDialog(open, close);
  const pathname = usePathname();

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-haspopup="dialog" className="-ml-2 grid size-11 place-items-center rounded-full text-ink lg:hidden">
        <Menu className="size-7 stroke-[1.5]" />
      </button>
      <dialog {...dialog} className="drawer drawer-left" aria-label="Menu">
        <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-3">
          <button type="button" onClick={close} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center self-end rounded-full">
            <X className="size-6" />
          </button>
          <nav aria-label="Mobile">
            <ul>
              {mainNav.map((item) => (
                <li key={item.href}>
                  {item.href === "/shop" ? (
                    <>
                      <button type="button" className={row} aria-expanded={shopOpen} aria-controls="mobile-shop" onClick={() => setShopOpen((v) => !v)}>
                        Shop
                        <ChevronDown className={cx("size-5 transition-transform", shopOpen && "rotate-180")} />
                      </button>
                      <ul id="mobile-shop" hidden={!shopOpen} className="border-b border-line py-2">
                        {shopLinks.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={close} aria-current={pathname === c.href ? "page" : undefined} className="flex min-h-11 items-center pl-4 text-lg aria-[current]:font-semibold aria-[current]:text-teal">
                              {c.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link href={item.href} onClick={close} aria-current={isActive(pathname, item.href) ? "page" : undefined} className={cx(row, "aria-[current]:text-teal")}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <ul className="mt-6 grid grid-cols-2 gap-3">
            {[{ href: "/wishlist", label: "Wishlist", Icon: Heart }, { href: "/account", label: "Account", Icon: UserRound }].map(({ href, label, Icon }) => (
              <li key={href}>
                <Link href={href} onClick={close} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-teal font-medium text-teal">
                  <Icon className="size-5" /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
