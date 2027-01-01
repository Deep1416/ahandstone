"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainNav } from "@/data/site";
import { cx } from "@/lib/utils";

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

/** Only the closest match is highlighted, so Specs Chains does not light up Shop as well. */
const isCurrent = (pathname: string, href: string) =>
  isActive(pathname, href) && !mainNav.some((other) => other.href.length > href.length && other.href.startsWith(href) && isActive(pathname, other.href));

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {mainNav.map((item) => {
          const active = isCurrent(pathname, item.href) || (item.href === "/shop" && pathname.startsWith("/product"));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cx(
                  "relative block px-1.5 py-2.5 font-serif text-[1.2rem] xl:px-2.5 min-[1400px]:px-3 xl:text-[1.35rem] font-semibold text-ink transition-colors after:absolute after:inset-x-1 whitespace-nowrap after:bottom-1 after:h-px after:origin-left after:bg-teal after:transition-transform after:duration-300 hover:text-teal",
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
