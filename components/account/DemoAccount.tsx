"use client";
import { useState, type FormEvent } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { ProductGridSkeleton } from "@/components/products/ProductGrid";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Field } from "@/components/ui/Field";
import { useHydrated } from "@/hooks/useHydrated";
import { AccountTiles } from "./AccountTiles";

/** Shown until Firebase keys are set. A display name kept on this device; not authentication. */
const useProfile = create<{ name: string; setName: (name: string) => void }>()(
  persist((set) => ({ name: "", setName: (name) => set({ name }) }), { name: "ahandstone-profile" }),
);

export function DemoAccount() {
  const { name, setName } = useProfile();
  const [error, setError] = useState("");
  if (!useHydrated()) return <ProductGridSkeleton count={2} />;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("displayName")).trim();
    setError(value ? "" : "Please enter a name.");
    if (value) setName(value);
  };
  return (
    <div className="max-w-3xl space-y-8">
      <DemoNotice><strong>Demo account.</strong> Sign-in is not connected yet, so there are no passwords here. Your name, wishlist and cart stay in this browser.</DemoNotice>
      {name ? (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-4xl">Hello, {name}</h2>
          <Button variant="outline" onClick={() => setName("")}>Remove my name</Button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4 rounded-card bg-cream p-6 sm:flex-row sm:items-start sm:p-8">
          <Field label="What should we call you?" name="displayName" autoComplete="given-name" error={error || undefined} className="flex-1" />
          <Button type="submit" className="sm:mt-[1.95rem]">Save name</Button>
        </form>
      )}
      <AccountTiles />
      <section aria-labelledby="orders-heading"><h2 id="orders-heading" className="text-3xl">Order history</h2><p className="mt-2">No orders yet. Your orders will show here once online ordering opens.</p></section>
    </div>
  );
}
