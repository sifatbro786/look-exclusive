"use client";

import { useState } from "react";
import { orders } from "@/lib/store/orders-store";
import { normalizePhone } from "@/lib/checkout/validate";
import OrderView from "./order-view";

const field = "h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15.5px] outline-none focus:border-ink";

/** Needs order number AND phone: the real endpoint will too, so numbers cannot be guessed. */
export default function TrackForm() {
  const [number, setNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState(undefined);
  const [error, setError] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const p = normalizePhone(phone);
    if (!number.trim() || !p) {
      setError("Enter your order number and the mobile number you ordered with.");
      setResult(undefined);
      return;
    }
    setError("");
    setResult(orders.find(number, p));
  };

  return (
    <div className="space-y-10">
      <form onSubmit={submit} noValidate className="grid max-w-3xl gap-4 sm:grid-cols-[1fr_1fr_auto]">
        <div>
          <label htmlFor="t-number" className="mb-1.5 block text-[14px] font-medium text-ink-2">Order number</label>
          <input id="t-number" placeholder="LE-XXXXXXX" value={number} onChange={(e) => setNumber(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="t-phone" className="mb-1.5 block text-[14px] font-medium text-ink-2">Mobile number</label>
          <input id="t-phone" type="tel" inputMode="tel" placeholder="01712345678" value={phone} onChange={(e) => setPhone(e.target.value)} className={field} />
        </div>
        <button type="submit" className="h-12 self-end rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
          Track
        </button>
      </form>
      {error && <p className="text-[14px] text-sale" role="alert">{error}</p>}
      {result === null && (
        <p className="rounded-xl bg-surface px-4 py-3 text-[15px]" role="status">
          No order matches those details on this device. Check the number, or call us and we will look it up.
        </p>
      )}
      {result && (
        <div>
          <p className="mb-5 text-[18px] font-semibold">Order {result.number}</p>
          <OrderView order={result} />
        </div>
      )}
    </div>
  );
}
