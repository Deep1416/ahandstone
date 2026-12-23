import { ProductGrid } from "@/components/products/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { toCard } from "@/lib/catalog";
import type { Product } from "@/types";

interface Props { id: string; title: string; text?: string; products: Product[]; cta?: { label: string; href: string }; tone?: "beige" | "cream" }

export const ProductSection = ({ id, title, text, products, cta, tone = "beige" }: Props) => (
  <section aria-labelledby={id} className={tone === "cream" ? "bg-cream section" : "section"}>
    <Reveal className="wrap">
      <SectionHeading id={id} title={title} text={text} />
      <ProductGrid products={products.map(toCard)} />
      {cta && <div className="mt-10 text-center"><ButtonLink href={cta.href} variant="outline">{cta.label}</ButtonLink></div>}
    </Reveal>
  </section>
);
