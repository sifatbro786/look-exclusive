"use client";

// Wishlist of product ids in localStorage. Same external-store pattern as the
// cart (no hydration mismatch, cross-tab sync). Signed in users get a server
// wishlist in Phase 3; this stays as the guest mode.

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site-config";

const KEY = siteConfig.wishlistStorageKey;
const EMPTY = Object.freeze([]);
let state = EMPTY;
let loaded = false;
const listeners = new Set();

function read() {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}
function write(next) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((l) => l());
}
function subscribe(l) {
  listeners.add(l);
  const on = (e) => {
    if (e.key !== KEY) return;
    state = read();
    l();
  };
  window.addEventListener("storage", on);
  return () => {
    listeners.delete(l);
    window.removeEventListener("storage", on);
  };
}
function snapshot() {
  if (!loaded) {
    state = read();
    loaded = true;
  }
  return state;
}

export const wishlist = {
  toggle(id) {
    const cur = snapshot();
    write(cur.includes(id) ? cur.filter((x) => x !== id) : [id, ...cur].slice(0, 100));
  },
};

export function useWishlist() {
  const ids = useSyncExternalStore(subscribe, snapshot, () => EMPTY);
  return { ids, has: (id) => ids.includes(id), ...wishlist };
}
