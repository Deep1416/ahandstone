"use client";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useMemo, useState, type FormEvent } from "react";
import { categories } from "@/data/nav-categories";
import { useCatalog } from "@/context/CatalogProvider";
import { searchProducts } from "@/lib/filters";
import { cx, formatPrice } from "@/lib/utils";

interface Props {
  autoFocus?: boolean;
  defaultValue?: string;
  className?: string;
  /** Hide live suggestions, for pages that already list results. */
  plain?: boolean;
  onNavigate?: () => void;
}

export function SearchBar({ autoFocus, defaultValue = "", className, plain, onNavigate }: Props) {
  const [value, setValue] = useState(defaultValue);
  const query = useDeferredValue(value);
  const catalog = useCatalog();
  const router = useRouter();
  const matches = useMemo(() => (query.trim() ? searchProducts(Object.values(catalog), query).slice(0, 4) : []), [catalog, query]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim()) return;
    onNavigate?.();
    router.push(`/search?q=${encodeURIComponent(value.trim())}`);
  };

  return (
    <div className={className}>
      <form action="/search" role="search" onSubmit={submit} className="flex gap-2">
        <label className="relative flex-1">
          <span className="sr-only">Search jewellery</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brown" />
          <input type="search" name="q" value={value} onChange={(e) => setValue(e.target.value)} autoFocus={autoFocus} autoComplete="off" placeholder="Try moonstone or hoops" className="field rounded-full! pl-11!" />
        </label>
        <button type="submit" className="hidden min-h-12 rounded-full bg-teal px-6 font-medium text-cream hover:bg-teal-deep sm:block">Search</button>
      </form>
      {!plain && (
        <div className="mt-4" aria-live="polite">
          {query.trim() ? (
            matches.length ? (
              <ul className="grid gap-1 sm:grid-cols-2">
                {matches.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/product/${p.slug}`} onClick={onNavigate} className="flex items-center gap-3 rounded-xl p-2 hover:bg-beige">
                      <Image src={p.image.src} alt="" width={56} height={56} className="size-14 rounded-lg object-cover" />
                      <span className="leading-tight">
                        <span className="block font-serif text-lg font-semibold text-teal">{p.name}</span>
                        <span className="text-[0.95rem]">{formatPrice(p.price)}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Nothing matches “{query}”. Try a stone, a metal or a type of jewellery.</p>
            )
          ) : (
            <ul className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <li key={c.href}><Link href={c.href} onClick={onNavigate} className={cx("inline-flex min-h-11 items-center rounded-full border border-teal px-4 text-teal hover:bg-teal hover:text-cream")}>{c.name}</Link></li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
