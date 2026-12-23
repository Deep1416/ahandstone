"use client";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { X } from "lucide-react";
import Link from "next/link";
import { useUi } from "@/context/ui-store";
import { Spark } from "@/components/ui/icons";

export function Toaster() {
  const { toasts, dismiss } = useUi();
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex flex-col items-center gap-2 px-4 lg:bottom-8">
      <AnimatePresence>
        {toasts.map((t) => (
          <m.div
            key={t.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.22 }}
            className="on-teal pointer-events-auto flex max-w-full items-center gap-3 rounded-full bg-teal py-1.5 pl-5 pr-1.5 text-cream shadow-panel"
          >
            <Spark className="size-3.5 shrink-0" />
            <span className="text-base leading-snug">{t.message}</span>
            {t.action && (
              <Link href={t.action.href} onClick={() => dismiss(t.id)} className="shrink-0 px-1 py-2 font-semibold underline underline-offset-4">
                {t.action.label}
              </Link>
            )}
            <button type="button" onClick={() => dismiss(t.id)} aria-label="Dismiss message" className="grid size-10 shrink-0 place-items-center rounded-full hover:bg-teal-deep">
              <X className="size-4" />
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
