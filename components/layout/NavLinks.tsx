"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";
import { cx } from "@/lib/utils";

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1 xl:gap-3">
        {mainNav.map((item) => {
          const active = isActive(pathname, item.href) || (item.href === "/shop" && pathname.startsWith("/product"));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "relative block px-3 py-2.5 font-serif text-[1.35rem] font-semibold text-ink transition-colors after:absolute after:inset-x-1 after:bottom-1 after:h-px after:origin-left after:bg-teal after:transition-transform after:duration-300 hover:text-teal",
                  active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
