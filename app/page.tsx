import { ArticleCard } from "@/components/journal/ArticleCard";
import { Benefits } from "@/components/home/Benefits";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { CraftStory } from "@/components/home/CraftStory";
import { HeroSection } from "@/components/home/HeroSection";
import { InstagramGallery } from "@/components/home/InstagramGallery";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductSection } from "@/components/home/ProductSection";
import { SpecsChains } from "@/components/home/SpecsChains";
import { Testimonials } from "@/components/home/Testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { articles } from "@/data/articles";
import { getBestSellers, getNewArrivals } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AHandstone | Handmade Jewellery in Natural Stone, India",
  absoluteTitle: true,
  description: "Handmade jewellery from India in natural stone, brass, copper and silver. Shop bracelets, pendants, earrings and rings, each made one at a time.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Benefits />
      <CategoryGrid />
      <ProductSection id="best-heading" title="Best Sellers" text="The handmade jewellery we would show you first." products={getBestSellers(8)} cta={{ label: "Shop all jewellery", href: "/shop" }} tone="cream" />
      <CraftStory />
      <SpecsChains />
      <ProductSection id="new-heading" title="New Arrivals" text="Fresh off the worktable, in very small numbers." products={getNewArrivals(4)} cta={{ label: "See what’s new", href: "/shop?sort=newest" }} />
      <InstagramGallery />
      <section aria-labelledby="journal-heading" className="bg-cream section">
        <div className="wrap">
          <SectionHeading id="journal-heading" title="From the Journal" />
          <ul className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => <li key={a.slug} className={i === 2 ? "sm:max-lg:hidden" : undefined}><ArticleCard article={a} headingLevel="h3" /></li>)}
          </ul>
        </div>
      </section>
      <Testimonials />
      <Newsletter />
    </>
  );
}
