import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/types";

export const CategoryCard = ({ category }: { category: Category }) => (
  <Link href={`/shop/${category.slug}`} className="group block text-center">
    <span className="relative block aspect-square overflow-hidden rounded-card bg-cream shadow-card">
      <Image src={category.image.src} alt={category.image.alt} fill sizes="(min-width: 1024px) 19vw, (min-width: 640px) 31vw, 46vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
    </span>
    <span className="mt-3 inline-flex min-h-8 items-center gap-2 font-serif text-[1.25rem] font-semibold group-hover:text-teal sm:gap-3 sm:text-2xl">
      {category.name}
      <ArrowRight className="size-[1.1rem] stroke-[1.6] transition-transform group-hover:translate-x-1 max-[379px]:hidden" aria-hidden="true" />
    </span>
  </Link>
);
