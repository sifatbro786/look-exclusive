"use client";

import { useState } from "react";
import Link from "next/link";
import { PackageCheck, Heart, Zap, ChevronRight } from "lucide-react";
import { useOrders } from "@/lib/store/orders-store";
import { useHydrated } from "@/lib/use-hydrated";
import { normalizePhone } from "@/lib/checkout/validate";
import { formatTaka } from "@/lib/format";

const field = "h-12 w-full rounded-xl border bg-white px-3.5 text-[15.5px] outline-none transition-colors focus:border-ink";
const PERKS = [
  [PackageCheck, "Every order in one place", "See where each parcel is and what you paid."],
  [Zap, "Faster checkout", "Your address and phone are filled in for you."],
  [Heart, "Keep your favourites", "Save frames and phones across your devices."],
];

// Sign in is UI only until Phase 3 (JWT in an httpOnly cookie, OTP optional).
// It validates, then says plainly that accounts are not open yet, so nobody
// types a password into a form that goes nowhere without being told.
function AuthCard() {
  const [mode, setMode] = useState("in");
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setDone(false);
  };
  const submit = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const next = {};
    if (mode === "up" && String(d.get("name") ?? "").trim().length < 2) next.name = "Enter your name.";
    if (!normalizePhone(d.get("phone"))) next.phone = "Enter a Bangladesh mobile number, like 01712345678.";
    if (String(d.get("password") ?? "").length < 8) next.password = "Use at least 8 characters.";
    setErrors(next);
    setDone(Object.keys(next).length === 0);
  };
  const cls = (k) => `${field} ${errors[k] ? "border-sale" : "border-line"}`;
  const Err = ({ k }) => (errors[k] ? <p className="mt-1 text-[13px] text-sale">{errors[k]}</p> : null);

  return (
    <div className="p-7 sm:p-11 lg:p-14">
      <div role="tablist" aria-label="Account" className="mb-8 grid grid-cols-2 border-b border-line">
        {[["in", "Sign in"], ["up", "Create account"]].map(([k, label]) => (
          <button
            key={k}
            role="tab"
            type="button"
            aria-selected={mode === k}
            onClick={() => switchMode(k)}
            className={`-mb-px border-b-2 pb-3.5 text-[16px] font-medium transition-colors ${mode === k ? "border-forest text-ink" : "border-transparent text-muted hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <h2 className="text-[28px] font-semibold leading-tight sm:text-[32px]">{mode === "in" ? "Welcome back" : "Join Look Exclusive"}</h2>
      <p className="mb-7 mt-1.5 text-[16px] text-ink-2">{mode === "in" ? "Sign in with your mobile number." : "It takes less than a minute."}</p>

      <form onSubmit={submit} noValidate className="space-y-4">
        {mode === "up" && (
          <div>
            <label htmlFor="a-name" className="mb-1.5 block text-[14px] font-medium text-ink-2">Full name</label>
            <input id="a-name" name="name" autoComplete="name" className={cls("name")} />
            <Err k="name" />
          </div>
        )}
        <div>
          <label htmlFor="a-phone" className="mb-1.5 block text-[14px] font-medium text-ink-2">Mobile number</label>
          <input id="a-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01712345678" className={cls("phone")} />
          <Err k="phone" />
        </div>
        <div>
          <label htmlFor="a-pass" className="mb-1.5 block text-[14px] font-medium text-ink-2">Password</label>
          <input id="a-pass" name="password" type="password" autoComplete={mode === "in" ? "current-password" : "new-password"} className={cls("password")} />
          <Err k="password" />
        </div>
        <button type="submit" className="h-13 w-full rounded-full bg-forest py-3.5 text-[16px] font-semibold text-ivory transition-colors hover:bg-forest-2">
          {mode === "in" ? "Sign in" : "Create account"}
        </button>
        {done && (
          <p className="rounded-xl bg-mint-100 px-4 py-3 text-[14.5px] leading-relaxed text-ink-2" role="status">
            Accounts open when the shop goes live. You can order as a guest today and follow it from{" "}
            <Link href="/track-order" className="font-medium text-ink underline underline-offset-4">Track order</Link>.
          </p>
        )}
      </form>
    </div>
  );
}

const STATUS = { pending: "Received", confirmed: "Confirmed", shipped: "On the way", delivered: "Delivered" };

function OrdersCard() {
  const hydrated = useHydrated();
  const orders = useOrders();
  return (
    <section aria-labelledby="h-orders" className="rounded-[var(--radius-panel)] border border-line bg-white p-7 sm:p-10">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="h-orders" className="text-[24px] font-semibold">Orders on this device</h2>
        <Link href="/track-order" className="text-[14.5px] font-medium text-ink-2 underline underline-offset-4 hover:text-ink">Track another</Link>
      </div>
      {!hydrated ? (
        <div className="mt-6 h-28 animate-pulse rounded-2xl bg-surface" aria-hidden />
      ) : orders.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-surface px-6 py-10 text-center">
          <p className="text-[17px] font-medium">No orders yet</p>
          <Link href="/shop" className="mt-4 inline-flex h-11 items-center rounded-full bg-forest px-6 text-[15px] font-semibold text-ivory">Start shopping</Link>
        </div>
      ) : (
        <ul className="mt-5 divide-y divide-line">
          {orders.map((o) => (
            <li key={o.number}>
              <Link href={`/order/success?o=${o.number}`} className="group flex items-center gap-4 py-4">
                <span className="min-w-0 flex-1">
                  <span className="block text-[16.5px] font-semibold">{o.number}</span>
                  <span className="block text-[13.5px] text-muted">
                    {new Date(o.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} · {o.items.reduce((n, i) => n + i.qty, 0)} items
                  </span>
                </span>
                <span className="hidden rounded-full bg-mint-100 px-3 py-1 text-[13px] font-medium text-brand sm:inline">{STATUS[o.status] ?? o.status}</span>
                <span className="text-[16px] font-semibold tabular-nums">{formatTaka(o.totals.total)}</span>
                <ChevronRight className="size-4.5 text-muted transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function AccountView() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <section className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white">
        <div className="grid lg:grid-cols-[1fr_1.1fr]">
          <div className="bg-forest p-7 text-ivory sm:p-11 lg:p-14">
            <p className="text-[14px] font-medium uppercase tracking-[0.14em] text-brass">Your account</p>
            <h1 className="mt-4 text-[34px] font-semibold leading-[1.05] sm:text-[48px]">Your eyewear, your orders, one place.</h1>
            <ul className="mt-10 space-y-6">
              {PERKS.map(([Icon, title, text]) => (
                <li key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-brass/50 text-brass">
                    <Icon className="size-5" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block text-[17px] font-medium">{title}</span>
                    <span className="block text-[15px] leading-relaxed text-ivory/65">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <AuthCard />
        </div>
      </section>
      <OrdersCard />
    </div>
  );
}
