"use client";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap section">
      <EmptyState headingLevel="h1" title="Something went wrong" text="This page did not load properly. Your cart and wishlist are safe.">
        <Button onClick={reset}>Try again</Button>
      </EmptyState>
    </div>
  );
}
