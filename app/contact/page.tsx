import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";
import { ContactForm } from "@/components/layout/ContactForm";
import { socials, whatsappLink } from "@/components/layout/socials";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { FaqList } from "@/components/ui/FaqList";
import { PageHeader } from "@/components/ui/PageHeader";
import { WhatsAppIcon } from "@/components/ui/icons";
import { faqs } from "@/data/faqs";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { emailEnabled } from "@/lib/server/email-enabled";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Questions about a piece, an order or a custom request? Get in touch with the Anjanneya studio, or find quick answers in our FAQ.",
  path: "/contact",
});

const details: { Icon: ComponentType<{ className?: string }>; label: string; value: string; href?: string }[] = [
  { Icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
  { Icon: Phone, label: "Phone", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}` },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: site.contact.whatsapp, href: whatsappLink },
  { Icon: MapPin, label: "Studio", value: site.contact.address },
  { Icon: Clock, label: "Hours", value: site.contact.hours },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
      <PageHeader title="Say hello"><p>Ask about a stone, a size or something made just for you.</p></PageHeader>
      <div className="wrap grid gap-10 pb-16 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <ContactForm enabled={emailEnabled} />
        <div>
          <h2 className="text-3xl">Reach us directly</h2>
          <p className="mt-1 text-[0.95rem] text-brown-deep">Our hours are still to be confirmed.</p>
          <dl className="mt-3 divide-y divide-line">
            {details.map(({ Icon, label, value, href }) => (
              <div key={label} className="py-4">
                <dt className="flex items-center gap-4 font-medium"><span className="text-teal" aria-hidden="true"><Icon className="size-5 shrink-0" /></span>{label}</dt>
                <dd className="break-words pl-9">{href ? <a href={href} {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer", "aria-label": `${label} ${value} (opens in a new tab)` })} className="link inline-flex min-h-11 items-center">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-6 text-2xl">Follow along</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal px-4 text-teal hover:bg-teal hover:text-cream"><Icon /> {label}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <section className="bg-cream section" aria-labelledby="faq-heading">
        <div className="wrap max-w-4xl!">
          <h2 id="faq-heading" className="mb-6 text-4xl">Quick answers</h2>
          <FaqList items={faqs.filter((_, i) => [1, 4, 5, 8].includes(i))} />
          <p className="mt-6"><Link href="/faq" className="link">See all questions</Link></p>
        </div>
      </section>
    </>
  );
}
