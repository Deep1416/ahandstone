import { Info } from "lucide-react";
import type { ReactNode } from "react";

export const DemoNotice = ({ children }: { children: ReactNode }) => (
  <p className="flex items-start gap-3 rounded-xl border border-teal/40 bg-cream px-4 py-3 text-[0.98rem]">
    <Info className="mt-0.5 size-5 shrink-0 text-teal" aria-hidden="true" />
    <span>{children}</span>
  </p>
);
