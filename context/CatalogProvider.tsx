"use client";
import { createContext, use, type ReactNode } from "react";
import type { ProductCardData } from "@/types";

type Catalog = Record<string, ProductCardData>;
const CatalogContext = createContext<Catalog>({});

/** Gives cart, wishlist and recently viewed the product details for the slugs they store. */
export function CatalogProvider({ catalog, children }: { catalog: Catalog; children: ReactNode }) {
  return <CatalogContext value={catalog}>{children}</CatalogContext>;
}

export const useCatalog = () => use(CatalogContext);
