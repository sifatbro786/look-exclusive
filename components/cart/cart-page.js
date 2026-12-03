"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { calculateCheckout } from "@/lib/checkout/calculate";
import CartLine from "./cart-lines";
import OrderSummary from "./order-summary";

export default function CartPage() {
  const hydrated = useHydrated();
  const { items, setQty, remove } = useCart();
  const [calc, setCalc] = useState(null);

  useEffect(() => {
    let live = true;
    calculateCheckout(items, {}).then((c) => live && setCalc(c));
    return () => {
      live = false;
    };
  }, [items]);

  if (!hydrated) return <div className="h-72 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />;

  if (items.length === 0) {
    return (
      <div className="grid place-items-center rounded-[var(--radius-panel)] bg-surface px-6 py-24 text-center">
        <div>
          <ShoppingBag className="mx-auto size-12 text-muted" strokeWidth={1.3} />
          <p className="mt-5 text-[22px] font-semibold">Your cart is empty</p>
          <p className="mt-1.5 text-muted">Frames, phones and accessories are one tap away.</p>
          <Link href="/shop" className="mt-7 inline-flex h-12 items-center rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
            Start shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
      <ul className="divide-y divide-line border-y border-line">
        {items.map((item) => (
          <CartLine key={item.key} item={item} onQty={setQty} onRemove={remove} />
        ))}
      </ul>
      <aside className="h-fit rounded-[var(--radius-panel)] bg-surface p-6 sm:p-8 lg:sticky lg:top-28">
        <h2 className="mb-3 text-[20px] font-semibold">Order summary</h2>
        <OrderSummary calc={calc} />
        <Link href="/checkout" className="mt-6 flex h-13 items-center justify-center rounded-full bg-forest py-3.5 text-[16px] font-semibold text-ivory">
          Checkout
        </Link>
        <Link href="/shop" className="mt-2 flex h-11 items-center justify-center text-[14.5px] font-medium text-ink-2 hover:text-ink">
          Continue shopping
        </Link>
      </aside>
    </div>
  );
}
