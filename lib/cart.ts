import { shipping } from "@/data/site";
import type { CartLine, ProductCardData } from "@/types";

export interface CartItem extends CartLine {
  product: ProductCardData;
  lineTotal: number;
}

export function resolveCart(lines: CartLine[], catalog: Record<string, ProductCardData>): CartItem[] {
  return lines.flatMap((line) => {
    const product = catalog[line.slug];
    return product ? [{ ...line, product, lineTotal: product.price * line.quantity }] : [];
  });
}

export function cartTotals(items: CartItem[]) {
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const shippingCost = subtotal === 0 || subtotal >= shipping.freeAbove ? 0 : shipping.flatRate;
  return {
    subtotal,
    shipping: shippingCost,
    total: subtotal + shippingCost,
    untilFreeShipping: Math.max(0, shipping.freeAbove - subtotal),
  };
}
