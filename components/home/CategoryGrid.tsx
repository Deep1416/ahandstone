import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { CategoryCard } from "./CategoryCard";

/** Two wide tiles then three on phones, so five categories never leave an orphan. */
export const CategoryGrid = () => (
  <section aria-labelledby="categories-heading" className="wrap pb-14 sm:pb-20">
    <SectionHeading id="categories-heading" title="Shop Our Favourites" />
    <ul className="grid grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-6 lg:grid-cols-5">
      {categories.map((c, i) => (
        <li key={c.slug} className={i < 2 ? "col-span-3 lg:col-span-1" : "col-span-2 lg:col-span-1"}><CategoryCard category={c} /></li>
      ))}
    </ul>
  </section>
);
