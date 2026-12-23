import Link from "next/link";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Policy } from "@/data/policies";

export const PolicyPage = ({ policy }: { policy: Policy }) => (
  <>
    <Breadcrumbs items={[{ name: policy.title, path: policy.path }]} />
    <PageHeader title={policy.title}><p>{policy.intro}</p></PageHeader>
    <div className="wrap pb-20">
      <div className="max-w-3xl space-y-8">
        <DemoNotice>Draft policy for this demo store. Have it reviewed and completed with your business details before launch.</DemoNotice>
        {policy.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-3xl">{s.heading}</h2>
            {s.body.map((t) => <p key={t} className="mt-3">{t}</p>)}
          </section>
        ))}
        <p>Questions? <Link href="/contact" className="link">Contact us</Link> or read the <Link href="/faq" className="link">FAQ</Link>.</p>
      </div>
    </div>
  </>
);
