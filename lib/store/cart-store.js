"use client";

// Guest cart, kept in localStorage and read through useSyncExternalStore.
//
// Why an external store and not useState + useEffect in a context:
// - The server snapshot is a constant empty cart, so SSR and the first client
//   render agree and there is no hydration mismatch on the header count.
// - Other tabs stay in sync through the "storage" event for free.
//
// Line identity follows the Footpath rule: productId + variant signature
// (variantCartKey). Prices stored on a line are for display only. From Phase 3
// the server recomputes every amount at checkout and ignores these numbers.
//
// Phase 3 adds the signed-in mode (server cart + POST /api/cart/merge on login),
// the same dual-mode design as the base.

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site-config";
import { variantCartKey } from "@/lib/store/variants";

const KEY = siteConfig.cartStorageKey;
const MAX_QTY = 10;
const EMPTY = Object.freeze({ items: [] });

let state = EMPTY;
let loaded = false;
const listeners = new Set();

function read() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    return parsed && Array.isArray(parsed.items) ? parsed : EMPTY;
  } catch {
    // Corrupt or blocked storage (Safari private mode) must not break the page.
    return EMPTY;
  }
}

function write(next) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Quota or privacy mode: keep the in-memory cart for this tab.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener) {
  listeners.add(listener);
  const onStorage = (e) => {
    if (e.key !== KEY) return;
    state = read();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  if (!loaded) {
    state = read();
    loaded = true;
  }
  return state;
}

const getServerSnapshot = () => EMPTY;

export const cart = {
  add(line, qty = 1) {
    // extraKey separates lines that differ only by customisation (a power
    // lens and its prescription). It is never part of `options`, which is the
    // stock key and must stay equal to the variant's own option pairs.
    const key = variantCartKey(line.productId, line.options) + (line.extraKey ? `@@${line.extraKey}` : "");
    const current = getSnapshot();
    const existing = current.items.find((i) => i.key === key);
    const items = existing
      ? current.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i))
      : [...current.items, { ...line, key, qty: Math.min(MAX_QTY, qty) }];
    write({ items });
  },
  setQty(key, qty) {
    const n = Math.max(1, Math.min(MAX_QTY, Math.floor(Number(qty) || 1)));
    write({ items: getSnapshot().items.map((i) => (i.key === key ? { ...i, qty: n } : i)) });
  },
  remove(key) {
    write({ items: getSnapshot().items.filter((i) => i.key !== key) });
  },
  clear() {
    write({ items: [] });
  },
};

export function useCart() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = snapshot.items.reduce((n, i) => n + i.qty, 0);
  const subtotal = snapshot.items.reduce((n, i) => n + i.qty * (i.unitPrice ?? 0), 0);
  return { items: snapshot.items, count, subtotal, ...cart };
}
