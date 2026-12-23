import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/types";
import { formatDate } from "@/lib/utils";

export const ArticleCard = ({ article, eager, headingLevel: Heading = "h2" }: { article: Article; eager?: boolean; headingLevel?: "h2" | "h3" }) => (
  <article className="group relative">
    <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
      <Image src={article.image.src} alt={article.image.alt} fill loading={eager ? "eager" : "lazy"} sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
    </div>
    <p className="mt-4 text-[0.95rem] text-brown-deep">{article.topic}, <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time></p>
    <Heading className="mt-1 text-[1.7rem]"><Link href={`/journal/${article.slug}`} className="underline-offset-4 after:absolute after:inset-0 hover:underline hover:decoration-1">{article.title}</Link></Heading>
    <p className="mt-2">{article.excerpt}</p>
  </article>
);
