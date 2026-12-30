"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { cart, useCart } from "@/lib/store/cart-store";
import { orders } from "@/lib/store/orders-store";
import { useHydrated } from "@/lib/use-hydrated";
import { calculateCheckout } from "@/lib/checkout/calculate";
import { normalizePhone, validateCheckout } from "@/lib/checkout/validate";
import { DISTRICTS } from "@/lib/data/locations";
import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";
import OrderSummary from "@/components/cart/order-summary";
import { lineDetails } from "@/components/cart/cart-lines";

const field = "h-12 w-full rounded-xl border bg-white px-3.5 text-[15.5px] outline-none transition-colors focus:border-ink";

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium text-ink-2">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1 text-[13px] text-sale">
          {error}
        </p>
      ) : (
        hint && <p className="mt-1 text-[13px] text-muted">{hint}</p>
      )}
    </div>
  );
}

const EMPTY_FORM = { name: "", phone: "", email: "", district: "", area: "", address: "", note: "", payment: "cod" };

export default function CheckoutForm() {
  const router = useRouter();
  const hydrated = useHydrated();
  const { items } = useCart();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [calc, setCalc] = useState(null);
  const [busy, setBusy] = useState(false);
  const submitted = useRef(false);

  useEffect(() => {
    let live = true;
    calculateCheckout(items, { district: form.district }).then((c) => live && setCalc(c));
    return () => {
      live = false;
    };
  }, [items, form.district]);

  if (!hydrated) return <div className="h-96 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />;

  if (items.length === 0 && !submitted.current) {
    return (
      <div className="rounded-[var(--radius-panel)] bg-surface px-6 py-20 text-center">
        <p className="text-[22px] font-semibold">Nothing to check out yet</p>
        <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
          Start shopping
        </Link>
      </div>
    );
  }

  const set = (k) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const cls = (k) => `${field} ${errors[k] ? "border-sale" : "border-line"}`;
  const aria = (k) => ({ "aria-invalid": Boolean(errors[k]), "aria-describedby": errors[k] ? `${k}-err` : undefined });

  const submit = (e) => {
    e.preventDefault();
    if (busy) return;
    const check = validateCheckout(form);
    setErrors(check.errors);
    if (!check.ok) {
      document.getElementById(Object.keys(check.errors)[0])?.focus();
      return;
    }
    setBusy(true);
    // PREVIEW: saved on this device only. Phase 3 posts to /api/orders and the
    // server recomputes every amount; the order number and token come back.
    const order = orders.place({
      customer: { name: form.name.trim(), phone: normalizePhone(form.phone), email: form.email.trim(), district: form.district, area: form.area.trim(), address: form.address.trim(), note: form.note.trim() },
      items,
      totals: calc,
      payment: form.payment,
    });
    submitted.current = true;
    cart.clear();
    router.push(`/order/success?o=${order.number}`);
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-16">
      <div className="space-y-10">
        {!siteConfig.ordersLive && (
          <p className="rounded-xl bg-mint-100 px-4 py-3 text-[14.5px] text-ink-2" role="note">
            Preview mode: orders are saved on this device only and are not sent to the shop yet.
          </p>
        )}

        <section aria-labelledby="h-contact">
          <h2 id="h-contact" className="mb-4 text-[20px] font-semibold">Contact</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}>
              <input id="name" autoComplete="name" value={form.name} onChange={set("name")} className={cls("name")} {...aria("name")} />
            </Field>
            <Field id="phone" label="Mobile number" error={errors.phone} hint="We call to confirm your order.">
              <input id="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="01712345678" value={form.phone} onChange={set("phone")} className={cls("phone")} {...aria("phone")} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="email" label="Email (optional)" error={errors.email}>
                <input id="email" type="email" autoComplete="email" value={form.email} onChange={set("email")} className={cls("email")} {...aria("email")} />
              </Field>
            </div>
          </div>
        </section>

        <section aria-labelledby="h-ship">
          <h2 id="h-ship" className="mb-4 text-[20px] font-semibold">Delivery address</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="district" label="District" error={errors.district}>
              <select id="district" autoComplete="address-level1" value={form.district} onChange={set("district")} className={cls("district")} {...aria("district")}>
                <option value="">Choose district</option>
                {DISTRICTS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </Field>
            <Field id="area" label="Area or thana" error={errors.area}>
              <input id="area" autoComplete="address-level2" value={form.area} onChange={set("area")} className={cls("area")} {...aria("area")} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="address" label="Full address" error={errors.address}>
                <textarea id="address" rows={3} autoComplete="street-address" placeholder="House, road, block and a landmark" value={form.address} onChange={set("address")} className={`${cls("address")} h-auto py-3`} {...aria("address")} />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field id="note" label="Note for the shop (optional)">
                <input id="note" maxLength={200} value={form.note} onChange={set("note")} className={`${field} border-line`} />
              </Field>
            </div>
          </div>
        </section>

        <fieldset>
          <legend className="mb-4 text-[20px] font-semibold">Payment</legend>
          <div className="space-y-3">
            <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${form.payment === "cod" ? "border-ink bg-white" : "border-line"}`}>
              <input type="radio" name="payment" value="cod" checked={form.payment === "cod"} onChange={set("payment")} className="mt-1 size-4 accent-forest" />
              <span>
                <span className="block text-[15.5px] font-medium">Cash on delivery</span>
                <span className="block text-[13.5px] text-muted">Pay the rider when you receive and check the product.</span>
              </span>
            </label>
            <label className={`flex items-start gap-3 rounded-2xl border border-line p-4 ${siteConfig.onlinePaymentLive ? "cursor-pointer" : "opacity-60"}`}>
              <input type="radio" name="payment" value="online" disabled={!siteConfig.onlinePaymentLive} checked={form.payment === "online"} onChange={set("payment")} className="mt-1 size-4 accent-forest" />
              <span>
                <span className="block text-[15.5px] font-medium">Pay online</span>
                <span className="block text-[13.5px] text-muted">
                  bKash, Nagad, Rocket or card. {siteConfig.onlinePaymentLive ? "" : "Opens when the shop goes live."}
                </span>
              </span>
            </label>
          </div>
        </fieldset>
      </div>

      <aside className="h-fit rounded-[var(--radius-panel)] bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="mb-2 text-[20px] font-semibold">Your order</h2>
        <ul className="divide-y divide-line">
          {items.map((i) => {
            const d = lineDetails(i);
            return (
              <li key={i.key} className="flex gap-3 py-3.5">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-white">
                  {i.image && <Image src={i.image} alt="" fill sizes="64px" className="object-cover" />}
                  <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-ink px-1 text-[11px] font-semibold leading-5 text-white">{i.qty}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[14.5px] font-medium leading-snug">{i.name}</p>
                  <p className="text-[12.5px] text-muted">{[d.options, d.lens].filter(Boolean).join(" · ")}</p>
                  {d.priceNote && <p className="mt-0.5 text-[12.5px] text-ink-2">{d.priceNote}</p>}
                </div>
                <p className="text-[14.5px] tabular-nums">{formatTaka(i.unitPrice * i.qty)}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-3">
          <OrderSummary calc={calc} />
        </div>
        <button type="submit" disabled={busy} className="mt-6 h-13 w-full rounded-full bg-forest py-3.5 text-[16px] font-semibold text-ivory disabled:opacity-60">
          {busy ? "Placing order…" : "Place order"}
        </button>
        <p className="mt-3 text-center text-[13px] text-muted">The final amount is confirmed when we call you.</p>
      </aside>
    </form>
  );
}
