"use client";

import { useCallback, useState } from "react";
import { Zap } from "lucide-react";
import ProductGrid from "@/components/ui/product-grid";
import Countdown from "./countdown";

/**
 * Flash sale block. The earliest end time drives the clock. Once it passes the
 * block hides itself instead of showing a stale price until the next
 * revalidation. (From Phase 3 the server also refuses expired flash prices at
 * checkout, so this is presentation only.)
 */
export default function FlashDeals({ deals }) {
  const [expired, setExpired] = useState(false);
  const onExpire = useCallback(() => setExpired(true), []);

  if (!deals.length || expired) return null;
  const endsAt = deals.map((d) => d.endsAt).sort()[0];

  return (
    <section className="rounded-[var(--radius-panel)] bg-surface p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-sale text-white">
            <Zap className="size-5" strokeWidth={2} fill="currentColor" />
          </span>
          <div>
            <h2 className="text-[22px] font-semibold leading-tight sm:text-[26px]">Flash sale</h2>
            <p className="text-[15px] text-muted">Limited stock at these prices</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-[15px] text-muted sm:inline">Ends in</span>
          <Countdown endsAt={endsAt} onExpire={onExpire} />
        </div>
      </div>
      <ProductGrid products={deals} />
    </section>
  );
}
