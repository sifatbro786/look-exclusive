"use client";

import { useState } from "react";
import Link from "next/link";
import { useOrders } from "@/lib/store/orders-store";
import { useHydrated } from "@/lib/use-hydrated";
import { normalizePhone } from "@/lib/checkout/validate";
import { formatTaka } from "@/lib/format";

const field = "h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15.5px] outline-none focus:border-ink";

// Sign in is UI only until Phase 3 (JWT in an httpOnly cookie, OTP optional).
// It validates, then says plainly that accounts are not open yet, so nobody
// types a password into a form that goes nowhere without being told.
function AuthForms() {
  const [mode, setMode] = useState("in");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (!normalizePhone(d.get("phone"))) return setErr("Enter a Bangladesh mobile number.");
    if (String(d.get("password") ?? "").length < 8) return setErr("Password needs at least 8 characters.");
    setErr("");
    setDone(true);
  };
  return (
    <div className="rounded-[var(--radius-panel)] bg-surface p-6 sm:p-9">
      <div role="tablist" className="mb-6 inline-flex rounded-full bg-white p-1">
        {[["in", "Sign in"], ["up", "Create account"]].map(([k, label]) => (
          <button key={k} role="tab" aria-selected={mode === k} type="button" onClick={() => { setMode(k); setDone(false); setErr(""); }} className={`h-10 rounded-full px-5 text-[14.5px] font-medium ${mode === k ? "bg-forest text-ivory" : "text-ink-2"}`}>
            {label}
          </button>
        ))}
      </div>
      <form onSubmit={submit} noValidate className="space-y-4">
        {mode === "up" && (
          <div>
            <label htmlFor="a-name" className="mb-1.5 block text-[14px] font-medium text-ink-2">Full name</label>
            <input id="a-name" name="name" autoComplete="name" className={field} />
          </div>
        )}
        <div>
          <label htmlFor="a-phone" className="mb-1.5 block text-[14px] font-medium text-ink-2">Mobile number</label>
          <input id="a-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="a-pass" className="mb-1.5 block text-[14px] font-medium text-ink-2">Password</label>
          <input id="a-pass" name="password" type="password" autoComplete={mode === "in" ? "current-password" : "new-password"} className={field} />
        </div>
        {err && <p className="text-[14px] text-sale" role="alert">{err}</p>}
        <button type="submit" className="h-12 w-full rounded-full bg-forest text-[15.5px] font-semibold text-ivory">
          {mode === "in" ? "Sign in" : "Create account"}
        </button>
        {done && (
          <p className="rounded-xl bg-mint-100 px-4 py-3 text-[14.5px]" role="status">
            Accounts open when the shop goes live. You can order as a guest now and track it with your order number.
          </p>
        )}
      </form>
    </div>
  );
}

export default function AccountView() {
  const hydrated = useHydrated();
  const orders = useOrders();
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <AuthForms />
      <section aria-labelledby="h-orders">
        <h2 id="h-orders" className="text-[22px] font-semibold">Orders on this device</h2>
        {!hydrated ? (
          <div className="mt-5 h-32 animate-pulse rounded-2xl bg-surface" aria-hidden />
        ) : orders.length === 0 ? (
          <p className="mt-4 text-[16px] text-muted">No orders yet. <Link href="/shop" className="font-medium text-ink underline underline-offset-4">Start shopping</Link>.</p>
        ) : (
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {orders.map((o) => (
              <li key={o.number}>
                <Link href={`/order/success?o=${o.number}`} className="flex items-center justify-between gap-4 py-4 hover:text-brand">
                  <span>
                    <span className="block text-[16px] font-medium">{o.number}</span>
                    <span className="block text-[13.5px] text-muted">{new Date(o.createdAt).toLocaleDateString("en-GB")} · {o.items.reduce((n, i) => n + i.qty, 0)} items</span>
                  </span>
                  <span className="text-[16px] font-semibold tabular-nums">{formatTaka(o.totals.total)}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
