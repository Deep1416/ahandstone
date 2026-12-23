import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PageHeader } from "@/components/ui/PageHeader";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Journal: Jewellery Styling, Stones & Care",
  description: "Styling guides, natural stone basics, jewellery care tips, festive ideas and studio stories from the AHandstone worktable.",
  path: "/journal",
});

export default function JournalPage() {
  const [lead, ...rest] = articles;
  return (
    <>
      <Breadcrumbs items={[{ name: "Journal", path: "/journal" }]} />
      <PageHeader title="The Journal"><p>Notes on wearing, choosing and looking after handmade jewellery.</p></PageHeader>
      <div className="wrap pb-16 sm:pb-24">
        <article className="group relative mb-12 grid items-center gap-6 lg:mb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-card shadow-card">
            <Image src={lead.image.src} alt={lead.image.alt} fill loading="eager" fetchPriority="high" sizes="(min-width: 1024px) 700px, 92vw" className="object-cover" />
          </div>
          <div>
            <p className="text-brown-deep">{lead.topic}, <time dateTime={lead.publishedAt}>{formatDate(lead.publishedAt)}</time></p>
            <h2 className="mt-2 text-4xl sm:text-5xl"><Link href={`/journal/${lead.slug}`} className="underline-offset-8 after:absolute after:inset-0 hover:underline hover:decoration-1">{lead.title}</Link></h2>
            <p className="mt-4 text-lg">{lead.excerpt}</p>
          </div>
        </article>
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2">{rest.map((a) => <li key={a.slug}><ArticleCard article={a} /></li>)}</ul>
      </div>
    </>
  );
}
