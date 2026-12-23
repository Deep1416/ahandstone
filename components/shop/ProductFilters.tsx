"use client";
import { categories } from "@/data/nav-categories";
import { PRICE_CEILING, activeFilterCount, defaultFilters } from "@/lib/filters";
import type { Filters, Material, ProductCardData } from "@/types";
import { formatPrice } from "@/lib/utils";

interface Props {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  /** Products in scope before filtering; decides which options are offered. */
  products: ProductCardData[];
  hideCategories?: boolean;
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function Group<T extends string>({ title, options, selected, onToggle }: { title: string; options: { value: T; label: string; count: number }[]; selected: T[]; onToggle: (value: T) => void }) {
  return (
    <fieldset className="border-b border-line py-5">
      <legend className="float-left mb-1 w-full font-serif text-xl font-semibold text-teal">{title}</legend>
      <ul className="clear-both">
        {options.map((o) => (
          <li key={o.value}>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 lg:min-h-9">
              <input type="checkbox" checked={selected.includes(o.value)} onChange={() => onToggle(o.value)} className="size-[1.15rem]" />
              <span className="flex-1">{o.label}</span>
              <span className="text-[0.95rem] text-brown-deep">{o.count}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

export function ProductFilters({ filters, onChange, products, hideCategories }: Props) {
  const materials = [...new Set(products.flatMap((p) => p.materials))].sort() as Material[];
  const stones = [...new Set(products.map((p) => p.stone))].sort();
  const count = activeFilterCount(filters);

  return (
    <div>
      <div className="flex min-h-11 items-center justify-between">
        <h2 className="text-2xl">Filters</h2>
        {count > 0 && (
          <button type="button" onClick={() => onChange({ ...defaultFilters, query: filters.query, sort: filters.sort })} className="link min-h-11">Clear all</button>
        )}
      </div>
      {!hideCategories && (
        <Group
          title="Category"
          options={categories.map((c) => ({ value: c.slug, label: c.name, count: products.filter((p) => p.category === c.slug).length })).filter((o) => o.count)}
          selected={filters.categories}
          onToggle={(v) => onChange({ categories: toggle(filters.categories, v) })}
        />
      )}
      <div className="border-b border-line py-5">
        <label className="block">
          <span className="font-serif text-xl font-semibold text-teal">Price</span>
          <span className="mt-1 block" aria-hidden="true">{filters.maxPrice >= PRICE_CEILING ? "Any price" : `Up to ${formatPrice(filters.maxPrice)}`}</span>
          <input
            type="range" min={500} max={PRICE_CEILING} step={100} value={filters.maxPrice}
            aria-label="Maximum price" aria-valuetext={filters.maxPrice >= PRICE_CEILING ? "Any price" : `Up to ${formatPrice(filters.maxPrice)}`}
            onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
            className="mt-1 h-11 w-full"
          />
        </label>
        <p className="flex justify-between text-[0.95rem] text-brown-deep"><span>{formatPrice(500)}</span><span>{formatPrice(PRICE_CEILING)}+</span></p>
      </div>
      <Group title="Material" options={materials.map((m) => ({ value: m, label: m, count: products.filter((p) => p.materials.includes(m)).length }))} selected={filters.materials} onToggle={(v) => onChange({ materials: toggle(filters.materials, v) })} />
      <Group title="Stone" options={stones.map((s) => ({ value: s, label: s, count: products.filter((p) => p.stone === s).length }))} selected={filters.stones} onToggle={(v) => onChange({ stones: toggle(filters.stones, v) })} />
    </div>
  );
}
