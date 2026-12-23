import Link from "next/link";
import type { ComponentProps } from "react";
import { cx } from "@/lib/utils";

const variants = {
  primary: "bg-teal text-cream hover:bg-teal-deep",
  outline: "border border-teal text-teal hover:bg-teal hover:text-cream",
  light: "bg-cream text-teal hover:bg-white",
} as const;

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-2.5 text-center text-[1.0625rem] font-medium leading-tight transition-colors duration-200 disabled:opacity-55";

type Variant = { variant?: keyof typeof variants };

export const Button = ({ variant = "primary", className, type = "button", ...props }: ComponentProps<"button"> & Variant) => (
  <button type={type} className={cx(base, variants[variant], className)} {...props} />
);

export const ButtonLink = ({ variant = "primary", className, ...props }: ComponentProps<typeof Link> & Variant) => (
  <Link className={cx(base, variants[variant], className)} {...props} />
);
