import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/lib/catalog";
import { cx } from "@/lib/utils";
import { CategoryCard } from "./CategoryCard";

/** Categories appear here once they have a product. */
const stocked = categories.filter((c) => getProductsByCategory(c.slug).length);
/** Four tiles sit two and two on phones, five sit two then three, six sit three and three. */
const wide = { 4: 4, 5: 2 }[stocked.length] ?? 0;
const columns = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" }[stocked.length];

export const CategoryGrid = () => (
  <section aria-labelledby="categories-heading" className="wrap pb-14 sm:pb-20">
    <SectionHeading id="categories-heading" title="Shop Our Favourites" />
    <ul className={cx("grid grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-6", columns)}>
      {stocked.map((c, i) => (
        <li key={c.slug} className={i < wide ? "col-span-3 lg:col-span-1" : "col-span-2 lg:col-span-1"}><CategoryCard category={c} /></li>
      ))}
    </ul>
  </section>
);
