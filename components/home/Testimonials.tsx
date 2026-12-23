import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/reviews";

export const Testimonials = () => (
  <section aria-labelledby="testimonials-heading" className="section">
    <Reveal className="wrap">
      <SectionHeading id="testimonials-heading" title="Kind Words" text="Sample testimonials, shown until real customer reviews are added." />
      <ul className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-teal/30">
        {testimonials.map((t) => (
          <li key={t.detail} className="md:px-8 md:first:pl-0 md:last:pr-0">
            <figure className="flex h-full flex-col text-center">
              <blockquote className="font-serif text-2xl font-medium leading-snug text-teal">“{t.quote}”</blockquote>
              <figcaption className="mt-4 text-[0.95rem] text-brown-deep"><span className="font-semibold">{t.name}</span><br />{t.detail}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Reveal>
  </section>
);
