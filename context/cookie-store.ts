"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CookieState {
  /** Null until the visitor has chosen. Nothing is tracked unless this is "yes". */
  choice: "yes" | "no" | null;
  choose: (choice: "yes" | "no" | null) => void;
}

export const useCookieChoice = create<CookieState>()(
  persist((set) => ({ choice: null, choose: (choice) => set({ choice }) }), { name: "ahandstone-cookies", version: 1 }),
);
