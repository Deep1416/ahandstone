"use client";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ProductImage } from "@/types";
import { cx } from "@/lib/utils";

/** Swipeable, scroll-snapped gallery. Thumbnails and arrows drive the same scroller. */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const scroller = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const show = (i: number) => {
    const el = scroller.current;
    const next = (i + images.length) % images.length;
    el?.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  };
  const arrow = "absolute top-1/2 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-cream/95 text-teal shadow-card hover:bg-white sm:grid";

  return (
    <section aria-label={`${name} photographs`} className="lg:sticky lg:top-32 lg:self-start">
      <div className="relative overflow-hidden shadow-card max-sm:-mx-[clamp(1rem,4vw,2.5rem)] sm:rounded-card">
        <ul
          ref={scroller}
          tabIndex={0}
          aria-label="Swipe or scroll to see more photographs"
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        >
          {images.map((img, i) => (
            <li key={img.src} className="relative aspect-square w-full shrink-0 snap-center bg-cream">
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1312px) 620px, (min-width: 1024px) 50vw, 100vw" loading={i === 0 ? "eager" : "lazy"} fetchPriority={i === 0 ? "high" : "low"} className="object-cover" />
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => show(index - 1)} aria-label="Previous photograph" className={cx(arrow, "left-3")}><ChevronLeft className="size-5" /></button>
        <button type="button" onClick={() => show(index + 1)} aria-label="Next photograph" className={cx(arrow, "right-3")}><ChevronRight className="size-5" /></button>
        <p className="absolute bottom-3 right-3 rounded-full bg-ink/75 px-3 py-0.5 text-sm text-white sm:hidden" aria-live="polite">
          {index + 1} / {images.length}
        </p>
      </div>
      <ul className="mt-3 flex gap-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`Show photograph ${i + 1} of ${images.length}`}
              aria-current={i === index}
              className={cx("relative block size-16 overflow-hidden rounded-lg transition-shadow sm:size-24", i === index ? "ring-2 ring-teal ring-offset-2 ring-offset-beige" : "opacity-80 hover:opacity-100")}
            >
              <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
