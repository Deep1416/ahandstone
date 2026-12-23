import Image from "next/image";
import type { ReactNode } from "react";

export const EmptyState = ({ title, text, children, headingLevel: Heading = "h2" }: { title: string; text: string; children?: ReactNode; headingLevel?: "h1" | "h2" }) => (
  <div className="flex flex-col items-center rounded-card bg-cream px-6 py-14 text-center sm:py-20">
    <Image src="/images/brand/sparrow.svg" alt="" width={248} height={192} className="mb-5 w-36" />
    <Heading className="text-3xl sm:text-4xl">{title}</Heading>
    <p className="mb-7 mt-3 max-w-md">{text}</p>
    <div className="flex flex-wrap justify-center gap-3">{children}</div>
  </div>
);
