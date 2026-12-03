"use client";

import { useSyncExternalStore } from "react";

// Open/closed state of the cart drawer. A store, not context, so the header
// button and the product page can open it without wrapping the app.
let open = false;
const listeners = new Set();
const set = (v) => {
  open = v;
  listeners.forEach((l) => l());
};
export const cartUi = { open: () => set(true), close: () => set(false) };
export function useCartDrawerOpen() {
  return useSyncExternalStore((l) => (listeners.add(l), () => listeners.delete(l)), () => open, () => false);
}
