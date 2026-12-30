"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatTaka } from "@/lib/format";
import { prescriptionSummary } from "@/lib/store/prescription";

/** Everything that tells two lines of the same product apart, as one text line. */
export function lineDetails(item) {
  const options = (item.options ?? []).map((o) => o.value).join(", ");
  return {
    options,
    lens: item.lens ? item.lens.name : "",
    rx: item.prescription ? prescriptionSummary(item.prescription) : "",
    // The power is not known yet, so the lens price is only a starting price.
    priceNote: item.lens?.priceStatus === "estimate" ? "Lens price is for standard power, we confirm it by phone" : "",
  };
}

/**
 * One cart line. `compact` is the drawer; the page uses the roomy layout.
 * Prices here are the display price stored when the line was added; the
 * server recomputes them at checkout (Phase 3).
 */
export default function CartLine({ item, onQty, onRemove, compact = false, onNavigate }) {
  const { options, lens, rx, priceNote } = lineDetails(item);
  const size = compact ? "size-20" : "size-24 sm:size-28";
  return (
    <li className="flex gap-4 py-5">
      <Link href={`/product/${item.slug}`} onClick={onNavigate} className={`relative ${size} shrink-0 overflow-hidden rounded-xl bg-surface`}>
        {item.image && <Image src={item.image} alt="" fill sizes="112px" className="object-cover" />}
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[13px] text-muted">{item.brandName}</p>
            <Link href={`/product/${item.slug}`} onClick={onNavigate} className="line-clamp-2 text-[15.5px] font-medium leading-snug hover:underline">
              {item.name}
            </Link>
          </div>
          <p className="shrink-0 text-[15.5px] font-semibold tabular-nums">{formatTaka(item.unitPrice * item.qty)}</p>
        </div>
        {(options || lens || rx) && (
          <p className="mt-1 text-[13.5px] leading-snug text-muted">
            {[options, lens, rx].filter(Boolean).join(" · ")}
          </p>
        )}
        {priceNote && <p className="mt-1 text-[13px] leading-snug text-ink-2">{priceNote}</p>}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex h-10 items-center rounded-full border border-line">
            <button type="button" aria-label={`Decrease quantity of ${item.name}`} disabled={item.qty <= 1} onClick={() => onQty(item.key, item.qty - 1)} className="grid size-10 place-items-center text-ink-2 disabled:opacity-35">
              <Minus className="size-4" />
            </button>
            <span className="w-7 text-center text-[14.5px] tabular-nums" aria-live="polite">{item.qty}</span>
            <button type="button" aria-label={`Increase quantity of ${item.name}`} disabled={item.qty >= 10} onClick={() => onQty(item.key, item.qty + 1)} className="grid size-10 place-items-center text-ink-2 disabled:opacity-35">
              <Plus className="size-4" />
            </button>
          </div>
          <button type="button" onClick={() => onRemove(item.key)} className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[13.5px] text-muted hover:text-sale">
            <Trash2 className="size-4" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
