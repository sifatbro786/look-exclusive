"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

/**
 * Two-column catalogue layout. The filter panel is server rendered and passed
 * in as a slot; this component only owns the open/close state of the phone
 * drawer, so there is exactly one copy of the panel in the DOM (no duplicate
 * ids, no hidden twin to keep in sync).
 *
 * lg and up: the panel is a sticky sidebar. Below lg: it is a left drawer that
 * opens from the "Filters" button and closes on backdrop, Escape, or when any
 * link or the price form inside it is used.
 */
export default function FilterShell({ panel, toolbar, activeCount = 0, children }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="grid gap-x-12 lg:grid-cols-[272px_minmax(0,1fr)] xl:gap-x-16">
      <div className={open ? "fixed inset-0 z-50 lg:static lg:z-auto" : "hidden lg:block"}>
        <button
          type="button"
          aria-label="Close filters"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="absolute inset-0 bg-ink/45 lg:hidden"
        />
        <div
          role="dialog"
          aria-label="Filters"
          onClick={(e) => e.target.closest?.("a") && setOpen(false)}
          onSubmit={() => setOpen(false)}
          className="absolute inset-y-0 left-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-paper px-5 pb-6 pt-4 shadow-2xl lg:static lg:block lg:w-auto lg:max-w-none lg:overflow-visible lg:bg-transparent lg:p-0 lg:shadow-none"
        >
          <div className="mb-2 flex items-center justify-between lg:hidden">
            <p className="text-[18px] font-semibold">Filters</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close filters"
              className="grid size-10 place-items-center rounded-full hover:bg-surface"
            >
              <X className="size-5" strokeWidth={1.75} />
            </button>
          </div>
          {/* No inner scroll or sticky: the sidebar simply flows with the page,
              so there is never a second scrollbar inside it. */}
          <div>{panel}</div>
        </div>
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-line pb-4">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-white lg:hidden"
          >
            <SlidersHorizontal className="size-4" strokeWidth={1.75} />
            Filters
            {activeCount > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-brass text-[12px] font-semibold text-forest">{activeCount}</span>
            )}
          </button>
          {toolbar}
        </div>
        {children}
      </div>
    </div>
  );
}
