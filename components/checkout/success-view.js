"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useOrders } from "@/lib/store/orders-store";
import { useHydrated } from "@/lib/use-hydrated";
import { siteConfig } from "@/lib/site-config";
import OrderView from "./order-view";

export default function SuccessView() {
  const number = useSearchParams().get("o");
  const hydrated = useHydrated();
  const order = useOrders().find((o) => o.number === number);

  if (!hydrated) return <div className="h-72 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />;
  if (!order) {
    return (
      <div className="rounded-[var(--radius-panel)] bg-surface px-6 py-20 text-center">
        <p className="text-[22px] font-semibold">We could not find that order on this device</p>
        <p className="mt-2 text-muted">If you just placed it, check your phone for our call or use Track order.</p>
        <Link href="/track-order" className="mt-6 inline-flex h-12 items-center rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
          Track an order
        </Link>
      </div>
    );
  }
  const hasLens = order.items.some((i) => i.lens);
  return (
    <div className="space-y-10">
      <div className="flex items-start gap-4">
        <CheckCircle2 className="mt-1 size-9 shrink-0 text-brand" strokeWidth={1.6} />
        <div>
          <h1 className="text-[30px] font-semibold leading-tight sm:text-[40px]">Thank you, {order.customer.name.split(" ")[0]}</h1>
          <p className="mt-2 text-[16px] text-ink-2">
            Order <span className="font-semibold text-ink">{order.number}</span> is in. We will call {order.customer.phone} to confirm
            {hasLens ? " your lens power, then make your glasses. Once they are ready, delivery takes" : " it, then deliver in"}{" "}
            {order.customer.district === "Dhaka" ? siteConfig.policies.insideDhakaDays : siteConfig.policies.outsideDhakaDays}.
          </p>
          {!siteConfig.ordersLive && <p className="mt-2 text-[14px] text-muted">Preview mode: this order is stored on this device only.</p>}
        </div>
      </div>
      <OrderView order={order} />
      <Link href="/shop" className="inline-flex h-12 items-center rounded-full border border-ink px-8 text-[15.5px] font-semibold">
        Continue shopping
      </Link>
    </div>
  );
}
