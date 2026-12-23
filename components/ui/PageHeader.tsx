import type { ReactNode } from "react";

export const PageHeader = ({ title, children }: { title: string; children?: ReactNode }) => (
  <header className="wrap pb-8 pt-3 sm:pb-12 sm:pt-6">
    <h1 className="text-[2.6rem] sm:text-6xl">{title}</h1>
    {children && <div className="mt-4 max-w-2xl text-lg">{children}</div>}
  </header>
);
