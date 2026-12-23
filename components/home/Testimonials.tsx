import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { customerReviews, testimonials, type CustomerReview } from "@/data/reviews";
import { getProduct } from "@/lib/catalog";

const FIRST = 6;
const real = customerReviews.length > 0;
const reviews: CustomerReview[] = real ? customerReviews : testimonials;

const ReviewCard = ({ review }: { review: CustomerReview }) => {
  const product = review.product ? getProduct(review.product) : undefined;
  return (
    <li>
      <figure className="flex h-full flex-col rounded-card bg-cream p-6 shadow-card sm:p-7">
        {review.rating && <Stars rating={review.rating} className="mb-3" />}
        <blockquote className="font-serif text-[1.4rem] font-medium leading-snug text-teal">“{review.text}”</blockquote>
        <figcaption className="mt-auto pt-5 text-[0.95rem] text-brown-deep">
          <span className="font-semibold">{review.name}</span>{review.place && `, ${review.place}`}
          {product && <><br />On the <Link href={`/product/${product.slug}`} className="link">{product.name}</Link></>}
        </figcaption>
      </figure>
    </li>
  );
};
const list = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6";

export const Testimonials = () => (
  <section id="reviews" aria-labelledby="testimonials-heading" className="section">
    <Reveal className="wrap">
      <SectionHeading id="testimonials-heading" title="Customer Reviews" text={real ? "Kind words from people who wear our jewellery." : "Sample reviews, shown until real customer reviews are added."} />
      <ul className={list}>{reviews.slice(0, FIRST).map((r, i) => <ReviewCard key={i} review={r} />)}</ul>
      {reviews.length > FIRST && (
        <details className="mt-6">
          <summary className="link mx-auto flex min-h-11 w-fit items-center font-medium">More reviews ({reviews.length - FIRST})</summary>
          <ul className={`${list} mt-4`}>{reviews.slice(FIRST).map((r, i) => <ReviewCard key={i} review={r} />)}</ul>
        </details>
      )}
    </Reveal>
  </section>
);
