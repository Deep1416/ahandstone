import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/journal/ArticleBody";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { articles } from "@/data/articles";
import { getArticle, getCategory, pickProducts, toCard } from "@/lib/catalog";
import { articleSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = getArticle((await params).slug);
  return a ? pageMetadata({ ...a.seo, path: `/journal/${a.slug}`, image: a.image, type: "article", publishedTime: a.publishedAt }) : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const category = getCategory(article.relatedCategory)!;
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 2);
  return (
    <>
      <Breadcrumbs items={[{ name: "Journal", path: "/journal" }, { name: article.title, path: `/journal/${article.slug}` }]} />
      <article className="wrap max-w-3xl! pb-14 pt-6">
        <header>
          <p className="text-brown-deep">{article.topic}, <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>, {article.readingMinutes} min read</p>
          <h1 className="mt-2 text-[2.5rem] sm:text-6xl">{article.title}</h1>
          <p className="mt-4 text-xl">{article.excerpt}</p>
          <div className="relative my-8 aspect-[4/3] overflow-hidden rounded-card shadow-card">
            <Image src={article.image.src} alt={article.image.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 768px) 700px, 92vw" className="object-cover" />
          </div>
        </header>
        <ArticleBody blocks={article.body} />
      </article>
      <section className="bg-cream section" aria-labelledby="pieces-heading">
        <div className="wrap">
          <h2 id="pieces-heading" className="mb-7 text-4xl">Pieces from this story</h2>
          <ProductGrid products={pickProducts(article.relatedProducts).map(toCard)} />
          <p className="mt-8">See more <Link href={`/shop/${category.slug}`} className="link">{category.heading.toLowerCase()}</Link>.</p>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="more-heading">
        <h2 id="more-heading" className="mb-7 text-4xl">Keep reading</h2>
        <ul className="grid gap-9 sm:grid-cols-2">{more.map((a) => <li key={a.slug}><ArticleCard article={a} headingLevel="h3" /></li>)}</ul>
      </section>
      <JsonLd data={articleSchema(article)} />
    </>
  );
}
