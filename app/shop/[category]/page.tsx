import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ShopBrowser } from "@/components/shop/ShopBrowser";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHeader } from "@/components/ui/PageHeader";
import { categories } from "@/data/categories";
import { getArticle, getCategory, getProductsByCategory, toCard } from "@/lib/catalog";
import { itemListSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).category);
  return category ? pageMetadata({ ...category.seo, path: `/shop/${category.slug}`, image: category.image }) : {};
}

export default async function CategoryPage({ params }: Props) {
  const category = getCategory((await params).category);
  if (!category) notFound();
  const products = getProductsByCategory(category.slug);
  const path = `/shop/${category.slug}`;

  return (
    <>
      <Breadcrumbs items={[{ name: "Shop", path: "/shop" }, { name: category.name, path }]} />
      <PageHeader title={category.heading}><p>{category.intro}</p></PageHeader>
      {products.length ? (
        <ShopBrowser products={products.map(toCard)} hideCategories />
      ) : (
        <div className="wrap pb-16 sm:pb-24">
          <EmptyState title={`${category.name} are coming soon`} text="There is nothing to buy here just yet. In the meantime, have a look at the rest of the shop.">
            <ButtonLink href="/shop">Browse all jewellery</ButtonLink>
          </EmptyState>
        </div>
      )}
      <section className="bg-cream section" aria-labelledby="guide-heading">
        <div className="wrap">
          <h2 id="guide-heading" className="text-4xl sm:text-5xl">Choosing your {category.singular}</h2>
          <div className="mt-7 grid gap-8 md:grid-cols-2 lg:gap-14">
            {category.guide.map((g) => (
              <div key={g.heading}><h3 className="text-2xl">{g.heading}</h3><p className="mt-2">{g.body}</p></div>
            ))}
          </div>
          <p className="mt-9">
            Keep looking:{" "}
            {categories.filter((c) => c.slug !== category.slug).map((c, i, all) => (
              <span key={c.slug}><Link href={`/shop/${c.slug}`} className="link">{c.heading.toLowerCase()}</Link>{i < all.length - 1 ? ", " : "."}</span>
            ))}
          </p>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="reading-heading">
        <h2 id="reading-heading" className="mb-7 text-4xl">Worth reading</h2>
        <ul className="grid gap-9 sm:grid-cols-2">
          {category.relatedArticles.flatMap((s) => getArticle(s) ?? []).map((a) => <li key={a.slug}><ArticleCard article={a} headingLevel="h3" /></li>)}
        </ul>
      </section>
      {products.length > 0 && <JsonLd data={itemListSchema(products, path)} />}
    </>
  );
}
