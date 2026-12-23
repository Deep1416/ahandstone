import Image from "next/image";
import Link from "next/link";
import { cx } from "@/lib/utils";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="AHandstone home" className={cx("flex items-center gap-1 sm:gap-2", className)}>
      <Image src="/images/brand/sparrow.svg" alt="" width={248} height={192} loading="eager" className="h-11 w-auto sm:h-16 lg:h-[4.75rem]" />
      <span className="flex flex-col leading-none">
        <span className={cx("font-serif text-[1.45rem] font-semibold tracking-tight sm:text-3xl lg:text-[2.2rem]", light ? "text-cream" : "text-ink")}>AHandstone</span>
        <span className={cx("mt-0.5 hidden font-serif text-base font-medium sm:block lg:text-lg", light ? "text-cream" : "text-brown-deep")}>handcrafted with heart</span>
      </span>
    </Link>
  );
}
