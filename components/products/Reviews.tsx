"use client";
import { Star } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { sampleReviews } from "@/data/reviews";
import { cx } from "@/lib/utils";

interface Review { author: string; title: string; body: string; rating: number }

const Stars = ({ rating }: { rating: number }) => (
  <p className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => <Star key={n} className={cx("size-4 text-brown", n <= rating && "fill-brown")} />)}
  </p>
);

export function Reviews({ productName }: { productName: string }) {
  const [reviews, setReviews] = useState<Review[]>(sampleReviews);
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [error, setError] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (!get("author") || !get("title") || !get("body")) return setError("Please fill in your name, a title and your review.");
    setReviews([{ author: `${get("author")} (your preview)`, title: get("title"), body: get("body"), rating }, ...reviews]);
    setError("");
    setOpen(false);
  };

  return (
    <section className="bg-cream section" aria-labelledby="reviews-heading">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
        <div>
          <h2 id="reviews-heading" className="text-3xl sm:text-4xl">Customer reviews</h2>
          <p className="mt-3 text-brown-deep">These are sample reviews to show the layout. Real reviews will appear once a review service is connected.</p>
          <Button variant="outline" className="mt-5" aria-expanded={open} aria-controls="review-form" onClick={() => setOpen(!open)}>{open ? "Cancel" : "Write a review"}</Button>
        </div>
        <div>
          <form id="review-form" hidden={!open} onSubmit={submit} noValidate className="mb-8 grid gap-4 rounded-card bg-beige p-5 sm:p-7">
            <fieldset>
              <legend className="font-medium">Your rating for {productName}</legend>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((n) => (
                  <label key={n} className="grid size-11 cursor-pointer place-items-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal">
                    <input type="radio" name="rating" value={n} checked={rating === n} onChange={() => setRating(n)} className="sr-only" />
                    <span className="sr-only">{n} {n === 1 ? "star" : "stars"}</span>
                    <Star className={cx("size-6 text-brown", n <= rating && "fill-brown")} aria-hidden="true" />
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1 font-medium">Name<input name="author" autoComplete="name" className="field font-normal" /></label>
            <label className="grid gap-1 font-medium">Title<input name="title" className="field font-normal" /></label>
            <label className="grid gap-1 font-medium">Review<textarea name="body" rows={4} className="field font-normal" /></label>
            {error && <p role="alert" className="font-medium text-[#8a2318]">{error}</p>}
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit">Preview review</Button>
              <p className="text-[0.95rem] text-brown-deep">Demo only. Your review is not sent or saved.</p>
            </div>
          </form>
          <ul className="divide-y divide-line">
            {reviews.map((r, i) => (
              <li key={`${r.title}-${i}`} className="py-6 first:pt-0 last:pb-0">
                <Stars rating={r.rating} />
                <h3 className="mt-2 text-2xl">{r.title}</h3>
                <p className="mt-1">{r.body}</p>
                <p className="mt-2 text-[0.95rem] font-medium text-brown-deep">{r.author}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
