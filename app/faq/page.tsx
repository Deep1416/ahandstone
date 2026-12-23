import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { faqs } from "@/data/faqs";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "FAQ: Orders, Stones & Jewellery Care",
  description: "Answers about AHandstone orders, delivery times, natural stones, tarnish, sensitive ears, returns and caring for handmade jewellery.",
  path: "/faq",
});

const groups = ["Our jewellery", "Orders & shipping", "Care & returns"] as const;

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
      <PageHeader title="Questions, answered" />
      <div className="wrap max-w-4xl! space-y-12 pb-20">
        {groups.map((g) => (
          <section key={g} aria-label={g}><h2 className="mb-4 text-3xl">{g}</h2><FaqList items={faqs.filter((f) => f.group === g)} /></section>
        ))}
        <p>Still wondering about something? <Link href="/contact" className="link">Write to us</Link>.</p>
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
