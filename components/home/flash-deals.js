"use client";

import { useCallback, useState } from "react";
import ProductCard from "@/components/ui/product-card";
import Countdown from "./countdown";

/**
 * Flash price band. The earliest end time drives the clock. Once it passes, the
 * band hides itself on the client instead of showing a stale price until the
 * next revalidation. (From Phase 3 the server also refuses expired flash
 * prices at checkout, so this is purely presentational.)
 */
export default function FlashDeals({ deals }) {
  const [expired, setExpired] = useState(false);
  const onExpire = useCallback(() => setExpired(true), []);

  if (!deals.length || expired) return null;
  const endsAt = deals.map((d) => d.endsAt).sort()[0];

  return (
    <section className="bg-ink text-paper">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20">
        <div className="lg:col-span-4">
          <p className="chart-label mb-4 flex items-center gap-3 text-paper/55">
            <span className="text-mint">03</span>
            <span className="h-px w-8 bg-paper/30" />
            Flash prices
          </p>
          <h2 className="display text-[clamp(1.9rem,4vw,3rem)]">Lower prices, while the clock runs.</h2>
          <div className="mt-6">
            <Countdown endsAt={endsAt} onExpire={onExpire} />
          </div>
          <p className="mt-4 text-[13px] text-paper/55">Limited stock at these prices. Not combined with coupons.</p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-3 lg:col-span-8 [&_h3]:text-paper [&_.text-muted]:text-paper/55 [&_s]:text-paper/45">
          {deals.map((d) => (
            <li key={d.id}>
              <ProductCard product={d} flashPrice={d.flashPrice} sizes="(min-width:1024px) 20vw, (min-width:640px) 30vw, 90vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
