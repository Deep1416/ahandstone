"use client";
import { useEffect, type ReactNode } from "react";

let navigated = false;

/** Re-mounts on navigation, giving each new page a short fade. The first load paints immediately. */
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    navigated = true;
  }, []);
  return <div className={navigated ? "animate-page" : undefined}>{children}</div>;
}
