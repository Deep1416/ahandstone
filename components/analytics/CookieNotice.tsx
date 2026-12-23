"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { useCookieChoice } from "@/context/cookie-store";
import { useHydrated } from "@/hooks/useHydrated";
import { analyticsEnabled, startAnalytics, stopAnalytics } from "@/lib/analytics";

/** Asks before any analytics loads. Both answers are equally easy to give. */
export function CookieNotice() {
  const { choice, choose } = useCookieChoice();
  const hydrated = useHydrated();

  useEffect(() => {
    if (choice === "yes") startAnalytics();
    if (choice === "no") stopAnalytics();
  }, [choice]);

  if (!analyticsEnabled || !hydrated || choice) return null;
  return (
    <section aria-label="Cookie choice" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 shadow-panel sm:inset-x-auto sm:bottom-5 sm:left-5 sm:max-w-md sm:rounded-card sm:border sm:p-5">
      <p>May we use Google Analytics cookies to see which pieces people like? They are never used for ads. <Link href="/privacy-policy" className="link">Read more</Link></p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <Button variant="outline" onClick={() => choose("no")}>No thanks</Button>
        <Button variant="outline" onClick={() => choose("yes")}>Accept</Button>
      </div>
    </section>
  );
}

/** Lets visitors change their mind from the footer. */
export function CookieSettings() {
  const choose = useCookieChoice((s) => s.choose);
  if (!analyticsEnabled) return null;
  return (
    <button type="button" className="min-h-11 text-left underline underline-offset-4 hover:text-white sm:min-h-0" onClick={() => { stopAnalytics(); choose(null); }}>
      Cookie choices
    </button>
  );
}
