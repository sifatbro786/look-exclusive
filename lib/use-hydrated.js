"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * false on the server and on the first client render, true after hydration.
 * Pages that read localStorage (cart, wishlist, orders) use it to show a
 * skeleton first, so an empty server snapshot never flashes "Your cart is empty".
 */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
