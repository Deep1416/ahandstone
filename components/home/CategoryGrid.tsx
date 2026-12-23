import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/categories";
import { getProductsByCategory } from "@/lib/catalog";
import { cx } from "@/lib/utils";
import { CategoryCard } from "./CategoryCard";

/** Categories appear here once they have a product. */
const stocked = categories.filter((c) => getProductsByCategory(c.slug).length);
const five = stocked.length === 5;

/** Five tiles sit two then three on phones; six sit three and three. */
export const CategoryGrid = () => (
  <section aria-labelledby="categories-heading" className="wrap pb-14 sm:pb-20">
    <SectionHeading id="categories-heading" title="Shop Our Favourites" />
    <ul className={cx("grid grid-cols-6 gap-x-3 gap-y-6 sm:gap-x-6", five && "lg:grid-cols-5")}>
      {stocked.map((c, i) => (
        <li key={c.slug} className={five && i < 2 ? "col-span-3 lg:col-span-1" : "col-span-2 lg:col-span-1"}><CategoryCard category={c} /></li>
      ))}
    </ul>
  </section>
);
