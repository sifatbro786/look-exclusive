"use client";

// PREVIEW ONLY. Keeps orders placed on this device so /order/success,
// /track-order and /account have something real to render before the backend
// exists. Phase 3 replaces every function here with API calls (guest orders
// by guestAccessToken, signed in orders by session); components keep the same
// shape: { number, createdAt, status, customer, items, totals, payment }.

import { useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site-config";

const KEY = `${siteConfig.cartStorageKey.replace(".cart.", ".orders.")}`;
const EMPTY = Object.freeze([]);
let state = EMPTY;
let loaded = false;
const listeners = new Set();

function read() {
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : EMPTY;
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

// Not Math.random alone: two tabs could collide. Time + random is enough for a preview.
function orderNumber() {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.floor(Math.random() * 36 ** 2).toString(36).toUpperCase().padStart(2, "0");
  return `LE-${t}${r}`;
}

export const orders = {
  place({ customer, items, totals, payment }) {
    const order = {
      number: orderNumber(),
      createdAt: new Date().toISOString(),
      status: "pending",
      customer,
      items,
      totals,
      payment,
    };
    write([order, ...snapshot()].slice(0, 20));
    return order;
  },
  get: (number) => snapshot().find((o) => o.number === number) ?? null,
  /** Both must match, the same guard the real tracking endpoint will use. */
  find: (number, phone) =>
    snapshot().find((o) => o.number.toLowerCase() === String(number).trim().toLowerCase() && o.customer.phone === phone) ?? null,
};

export function useOrders() {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY);
}
