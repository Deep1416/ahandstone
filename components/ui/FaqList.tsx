import { Plus } from "lucide-react";
import type { Faq } from "@/types";

export const FaqList = ({ items }: { items: Faq[] }) => (
  <div className="divide-y divide-line border-y border-line">
    {items.map((f) => (
      <details key={f.question} className="group">
        <summary className="flex min-h-14 items-center justify-between gap-4 py-3 font-serif text-[1.35rem] font-semibold leading-snug text-teal">
          {f.question}
          <Plus className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
        </summary>
        <p className="max-w-2xl pb-5">{f.answer}</p>
      </details>
    ))}
  </div>
);
