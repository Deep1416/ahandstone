import { Stars } from "@/components/ui/Stars";
import { customerReviews } from "@/data/reviews";
import { SampleReviews } from "./SampleReviews";

export function Reviews({ slug, name }: { slug: string; name: string }) {
  if (!customerReviews.length) return <SampleReviews productName={name} />;
  const reviews = customerReviews.filter((r) => r.product === slug);
  if (!reviews.length) return null;
  return (
    <section className="bg-cream section" aria-labelledby="reviews-heading">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <h2 id="reviews-heading" className="text-3xl sm:text-4xl">Customer reviews</h2>
        <ul className="divide-y divide-line">
          {reviews.map((r, i) => (
            <li key={i} className="py-6 first:pt-0 last:pb-0">
              {r.rating && <Stars rating={r.rating} className="mb-2" />}
              <p className="text-lg">{r.text}</p>
              <p className="mt-2 text-[0.95rem] font-medium text-brown-deep">{r.name}{r.place && `, ${r.place}`}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
