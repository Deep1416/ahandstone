import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getProductsByCategory } from "@/lib/catalog";
import { ProductSection } from "./ProductSection";

/** Shows a short "coming soon" note until the first specs chain is added to data/products.ts. */
export function SpecsChains() {
  const products = getProductsByCategory("specs-chains").slice(0, 4);
  const shared = { id: "specs-heading", title: "Specs Chains" };
  if (products.length) return <ProductSection {...shared} text="Handmade chains to keep your glasses close." products={products} cta={{ label: "Shop specs chains", href: "/shop/specs-chains" }} tone="cream" />;
  return (
    <section aria-labelledby={shared.id} className="bg-cream section">
      <Reveal className="wrap text-center">
        <SectionHeading {...shared} text="Handmade chains to keep your glasses close. Coming soon." />
        <ButtonLink href="/shop/specs-chains" variant="outline">How to choose one</ButtonLink>
      </Reveal>
    </section>
  );
}
