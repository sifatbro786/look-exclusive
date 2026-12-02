"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import ProductGrid from "@/components/ui/product-grid";

/**
 * Tabbed product row. All lists arrive prerendered from the server; switching a
 * tab is local state only, no request.
 */
export default function ProductTabs({ title, tabs }) {
  const [active, setActive] = useState(tabs[0]?.key);
  const current = tabs.find((t) => t.key === active) ?? tabs[0];

  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h2 className="text-[24px] font-semibold leading-tight sm:text-[28px]">{title}</h2>
          <div role="tablist" aria-label={title} className="mt-3 flex gap-5">
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={t.key === current.key}
                onClick={() => setActive(t.key)}
                className={`relative pb-1.5 text-[15px] transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:rounded-full after:transition-colors ${
                  t.key === current.key ? "font-medium text-ink after:bg-ink" : "text-muted after:bg-transparent hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <Link href={current.href} className="group flex items-center gap-0.5 text-[14.5px] font-medium text-ink-2 hover:text-ink">
          View all
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
        </Link>
      </div>
      <div role="tabpanel">
        <ProductGrid products={current.products} />
      </div>
    </section>
  );
}
