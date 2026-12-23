import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <div className="wrap section">
      <EmptyState headingLevel="h1" title="This branch is empty" text="The page you were looking for has flown off, or never nested here. The jewellery is still where you left it.">
        <ButtonLink href="/shop">Shop the collection</ButtonLink>
        <ButtonLink href="/" variant="outline">Go home</ButtonLink>
      </EmptyState>
    </div>
  );
}
