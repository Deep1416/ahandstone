"use client";
import { create } from "zustand";

export interface Toast {
  id: number;
  message: string;
  action?: { label: string; href: string };
}

interface UiState {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toasts: Toast[];
  toast: (message: string, action?: Toast["action"]) => void;
  dismiss: (id: number) => void;
}

let nextId = 1;

export const useUi = create<UiState>()((set, get) => ({
  cartOpen: false,
  setCartOpen: (cartOpen) => set({ cartOpen }),
  toasts: [],
  toast: (message, action) => {
    const id = nextId++;
    set((s) => ({ toasts: [...s.toasts.slice(-1), { id, message, action }] }));
    setTimeout(() => get().dismiss(id), 4000);
  },
  dismiss: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
