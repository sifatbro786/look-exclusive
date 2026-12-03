"use client";

import { Check } from "lucide-react";
import { outOfStockValuesFor } from "@/lib/store/variants";

/**
 * One group of buttons per option axis. Colour values that carry a swatch are
 * drawn as circles, everything else (memory) as pills.
 *
 * Nothing is disabled: clicking a value that has no variant with the current
 * choices on the other axes moves them (see reconcileSelection), so there is no
 * dead end. Values that lead only to sold out variants are struck through.
 */
export default function VariantPicker({ variantOptions, variants, selection, onSelect }) {
  return (
    <div className="space-y-6">
      {variantOptions.map((axis) => {
        const soldOut = outOfStockValuesFor(variants, axis.name, selection);
        const chosen = selection[axis.name];
        const swatches = axis.values.some((v) => v.swatch);

        return (
          <fieldset key={axis.name}>
            <legend className="mb-3 text-[15.5px]">
              <span className="font-semibold">{axis.name}</span>
              <span className="text-ink-2">: {chosen}</span>
            </legend>

            <div className="flex flex-wrap gap-3">
              {axis.values.map((v) => {
                const on = chosen === v.value;
                const out = soldOut.has(v.value);

                return swatches ? (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => onSelect(axis.name, v.value)}
                    aria-pressed={on}
                    aria-label={out ? `${v.value}, sold out` : v.value}
                    title={out ? `${v.value} (sold out)` : v.value}
                    className={`relative grid size-11 place-items-center rounded-full ring-1 ring-ink/15 transition-shadow ${
                      on ? "ring-2 ring-forest ring-offset-2 ring-offset-paper" : "hover:ring-ink/50"
                    }`}
                    style={{ backgroundColor: v.swatch }}
                  >
                    {on && <Check className="size-4 text-white mix-blend-difference" strokeWidth={3} />}
                    {out && <span className="absolute inset-x-1 top-1/2 h-px -rotate-45 bg-ink/60" aria-hidden />}
                  </button>
                ) : (
                  <button
                    key={v.value}
                    type="button"
                    onClick={() => onSelect(axis.name, v.value)}
                    aria-pressed={on}
                    className={`rounded-xl border px-5 py-3 text-[15.5px] transition-colors ${
                      on ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink"
                    } ${out ? "text-muted line-through" : ""}`}
                  >
                    {v.value}
                    {out && <span className="sr-only"> (sold out)</span>}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
