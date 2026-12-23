import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { breadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "./JsonLd";

export interface Crumb {
  name: string;
  path: string;
}

/** Visible trail plus matching BreadcrumbList data. Home is added automatically. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="wrap pt-4 text-[0.95rem] text-brown-deep sm:pt-6">
      <ol className="flex flex-wrap items-center gap-x-1">
        {trail.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
            {i < trail.length - 1 ? (
              <Link href={c.path} className="py-1.5 underline-offset-4 hover:text-teal hover:underline">{c.name}</Link>
            ) : (
              <span aria-current="page" className="py-1.5 text-ink">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
      <JsonLd data={breadcrumbSchema(trail)} />
    </nav>
  );
}
