import type { ComponentProps } from "react";
import { cx } from "@/lib/utils";

type Props = { label: string; name: string; error?: string; hint?: string; className?: string } & (
  | ({ multiline: true } & ComponentProps<"textarea">)
  | ({ multiline?: false } & ComponentProps<"input">)
);

export function Field({ label, name, error, hint, className, multiline, ...rest }: Props) {
  const id = `field-${name}`;
  const shared = { id, name, "aria-invalid": Boolean(error), "aria-describedby": error || hint ? `${id}-note` : undefined, className: "field" };
  return (
    <div className={cx("grid content-start gap-1", className)}>
      <label htmlFor={id} className="font-medium">{label}</label>
      {multiline ? <textarea rows={5} {...(rest as ComponentProps<"textarea">)} {...shared} /> : <input {...(rest as ComponentProps<"input">)} {...shared} />}
      {(error || hint) && <p id={`${id}-note`} className={cx("text-[0.95rem]", error ? "font-medium text-[#8a2318]" : "text-brown-deep")}>{error ?? hint}</p>}
    </div>
  );
}
