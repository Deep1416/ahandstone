"use client";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { categories } from "@/data/nav-categories";
import { useDialog } from "@/hooks/useDialog";
import { activeFilterCount, applyFilters, defaultFilters, filtersFromParams, filtersToParams, sortOptions } from "@/lib/filters";
import type { Filters, ProductCardData, SortKey } from "@/types";
import { ProductFilters } from "./ProductFilters";

const PAGE = 12;
interface Props { products: ProductCardData[]; hideCategories?: boolean }

/** The fallback renders the default listing, so products are in the static HTML for crawlers and slow devices. */
export const ShopBrowser = (props: Props) => (
  <Suspense fallback={<BrowserView {...props} filters={defaultFilters} onChange={() => {}} />}>
    <UrlBrowser {...props} />
  </Suspense>
);

/**
 * Filters are mirrored to the URL so results can be shared and restored. Local state stays the source
 * of truth while typing; `pending` holds URLs we wrote that the router has not reported back yet, which
 * lets us tell our own updates apart from real navigation (for example, clicking Shop in the menu).
 */
function UrlBrowser(props: Props) {
  const url = useSearchParams().toString();
  const [state, setState] = useState(() => ({ filters: filtersFromParams(new URLSearchParams(url)), seen: url, pending: [] as string[] }));

  if (url !== state.seen) {
    const own = state.pending.indexOf(url);
    setState(
      own >= 0
        ? { ...state, seen: url, pending: state.pending.slice(own + 1) }
        : { filters: filtersFromParams(new URLSearchParams(url)), seen: url, pending: [] },
    );
  }

  const onChange = (patch: Partial<Filters>) => {
    const filters = { ...state.filters, ...patch };
    // Round-trip through URLSearchParams so the string matches what the router reports.
    const next = new URLSearchParams(filtersToParams(filters)).toString();
    setState((s) => ({ ...s, filters, pending: next === s.seen && !s.pending.length ? [] : [...s.pending, next] }));
    window.history.replaceState(null, "", next ? `?${next}` : window.location.pathname);
  };
  return <BrowserView {...props} filters={state.filters} onChange={onChange} />;
}

function BrowserView({ products, hideCategories, filters, onChange }: Props & { filters: Filters; onChange: (patch: Partial<Filters>) => void }) {
  const [drawer, setDrawer] = useState(false);
  const [pages, setPages] = useState(1);
  const close = useCallback(() => setDrawer(false), []);
  const dialog = useDialog(drawer, close);
  const results = useMemo(() => applyFilters(products, filters), [products, filters]);
  const active = activeFilterCount(filters);
  const shown = results.slice(0, pages * PAGE);

  const change = (patch: Partial<Filters>) => {
    setPages(1);
    onChange(patch);
  };
  const chips = [
    ...filters.categories.map((v) => ({ label: categories.find((c) => c.slug === v)?.name ?? v, clear: { categories: filters.categories.filter((x) => x !== v) } })),
    ...filters.materials.map((v) => ({ label: v, clear: { materials: filters.materials.filter((x) => x !== v) } })),
    ...filters.stones.map((v) => ({ label: v, clear: { stones: filters.stones.filter((x) => x !== v) } })),
  ];

  return (
    <div className="wrap grid gap-10 pb-16 sm:pb-24 lg:grid-cols-[15.5rem_1fr] xl:gap-14">
      <aside aria-label="Product filters" className="hidden lg:block">
        <ProductFilters filters={filters} onChange={change} products={products} hideCategories={hideCategories} />
      </aside>
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <label className="relative w-full sm:w-auto sm:flex-1">
            <span className="sr-only">Search these products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-brown" />
            <input type="search" value={filters.query} onChange={(e) => change({ query: e.target.value })} placeholder="Search by name or stone" className="field rounded-full! pl-11!" />
          </label>
          <button type="button" onClick={() => setDrawer(true)} aria-haspopup="dialog" className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-teal px-5 font-medium text-teal lg:hidden">
            <SlidersHorizontal className="size-[1.15rem]" /> Filter{active > 0 && ` (${active})`}
          </button>
          <label className="relative flex-1 text-teal sm:flex-none">
            <span className="sr-only">Sort products</span>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" aria-hidden="true" />
            <select value={filters.sort} onChange={(e) => change({ sort: e.target.value as SortKey })} className="field appearance-none rounded-full! border-teal! bg-transparent! pl-5! pr-10! font-medium text-teal!">
              {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </label>
        </div>
        <div className="mb-5 flex min-h-8 flex-wrap items-center gap-2">
          <p aria-live="polite" className="mr-2 text-brown-deep">{results.length} {results.length === 1 ? "piece" : "pieces"}</p>
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={() => change(c.clear)} aria-label={`Remove filter ${c.label}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-cream px-3 text-[0.95rem] text-teal hover:bg-white">
              {c.label} <X className="size-3.5" />
            </button>
          ))}
        </div>
        {shown.length ? (
          <ProductGrid products={shown} columns={3} eagerCount={3} headingLevel="h2" />
        ) : (
          <EmptyState title="Nothing here just yet" text="No pieces match those filters. Try widening the price or removing one of the options.">
            <Button onClick={() => change(defaultFilters)}>Clear search and filters</Button>
          </EmptyState>
        )}
        {results.length > shown.length && (
          <div className="mt-12 text-center">
            <p className="mb-3 text-brown-deep">Showing {shown.length} of {results.length}</p>
            <Button variant="outline" onClick={() => setPages(pages + 1)}>Load more</Button>
          </div>
        )}
      </div>
      <dialog {...dialog} className="drawer drawer-left" aria-label="Filter products">
        <div className="flex h-full flex-col">
          <button type="button" onClick={close} aria-label="Close filters" className="mr-3 mt-3 grid size-11 shrink-0 place-items-center self-end rounded-full"><X className="size-6" /></button>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6">
            <ProductFilters filters={filters} onChange={change} products={products} hideCategories={hideCategories} />
          </div>
          <div className="border-t border-line p-4"><Button className="w-full" onClick={close}>Show {results.length} {results.length === 1 ? "piece" : "pieces"}</Button></div>
        </div>
      </dialog>
    </div>
  );
}
