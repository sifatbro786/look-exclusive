"use client";

import Image from "next/image";
import { formatTaka } from "@/lib/format";
import { lineDetails } from "@/components/cart/cart-lines";
import OrderSummary from "@/components/cart/order-summary";

const STEPS = ["pending", "confirmed", "shipped", "delivered"];
const LABEL = { pending: "Order received", confirmed: "Confirmed", shipped: "On the way", delivered: "Delivered" };

/** Read only order: the success page and tracking result both render this. */
export default function OrderView({ order }) {
  const at = STEPS.indexOf(order.status);
  const c = order.customer;
  return (
    <div className="space-y-8">
      <ol className="grid grid-cols-4 gap-2" aria-label="Order progress">
        {STEPS.map((s, i) => (
          <li key={s}>
            <div className={`h-1.5 rounded-full ${i <= at ? "bg-forest" : "bg-surface-2"}`} />
            <p className={`mt-2 text-[12.5px] sm:text-[14px] ${i <= at ? "font-medium text-ink" : "text-muted"}`}>{LABEL[s]}</p>
          </li>
        ))}
      </ol>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-line border-y border-line">
          {order.items.map((i) => {
            const d = lineDetails(i);
            return (
              <li key={i.key} className="flex gap-4 py-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-surface">
                  {i.image && <Image src={i.image} alt="" fill sizes="80px" className="object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[15.5px] font-medium">{i.name}</p>
                  <p className="text-[13.5px] text-muted">{[d.options, d.lens, d.rx].filter(Boolean).join(" · ")}</p>
                  {d.priceNote && <p className="mt-0.5 text-[13.5px] text-ink-2">{d.priceNote}</p>}
                  <p className="mt-1 text-[13.5px] text-muted">Qty {i.qty}</p>
                </div>
                <p className="text-[15.5px] font-semibold tabular-nums">{formatTaka(i.unitPrice * i.qty)}</p>
              </li>
            );
          })}
        </ul>
        <div className="space-y-6">
          <div className="rounded-[var(--radius-card)] bg-surface p-6">
            <OrderSummary calc={order.totals} />
            <p className="mt-3 text-[13.5px] text-muted">{order.payment === "cod" ? "Cash on delivery" : "Paid online"}</p>
          </div>
          <div className="text-[15px] leading-relaxed text-ink-2">
            <p className="font-medium text-ink">{c.name}</p>
            <p>{c.phone}</p>
            <p>
              {c.address}, {c.area}, {c.district}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
