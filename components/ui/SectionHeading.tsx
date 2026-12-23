import { cx } from "@/lib/utils";

/** Centred heading between two fine rules, as in the brand reference. */
export const SectionHeading = ({ id, title, text, light }: { id: string; title: string; text?: string; light?: boolean }) => (
  <div className="mb-8 sm:mb-11">
    <div className="mx-auto flex max-w-4xl items-center justify-center gap-4 sm:gap-8">
      <span className={cx("h-px flex-1", light ? "bg-teal-light/60" : "bg-teal/70")} aria-hidden="true" />
      <h2 id={id} className={cx("text-[2rem] sm:text-[2.6rem]", light && "text-cream")}>{title}</h2>
      <span className={cx("h-px flex-1", light ? "bg-teal-light/60" : "bg-teal/70")} aria-hidden="true" />
    </div>
    {text && <p className={cx("mx-auto mt-3 max-w-xl text-center", light && "text-cream/90")}>{text}</p>}
  </div>
);
