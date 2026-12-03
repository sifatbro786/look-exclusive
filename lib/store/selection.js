// Selection helpers that sit on top of lib/store/variants.js (which stays a
// byte-for-byte copy of the Footpath base, so shared fixes can flow back).

import { findVariant } from "./variants";

/**
 * Apply one click on an option axis.
 *
 * If the new combination exists it is used as is (even when sold out, so the
 * page can say "sold out" instead of silently jumping elsewhere). If it does
 * not exist (Blue has no 8/256 GB), the other axes move to the closest real
 * variant that has the clicked value: most axes kept, in-stock preferred.
 * The shopper can therefore never end up on a combination that cannot be bought.
 */
export function reconcileSelection(variants = [], selection = {}, axis, value) {
  const next = { ...selection, [axis]: value };
  if (findVariant(variants, next)) return next;

  const candidates = variants.filter((v) => v.options?.some((o) => o.name === axis && o.value === value));
  if (!candidates.length) return selection;

  const score = (v) => {
    const kept = v.options.filter((o) => o.name !== axis && selection[o.name] === o.value).length;
    return kept * 10 + ((Number(v.stock) || 0) > 0 ? 1 : 0);
  };
  const best = candidates.reduce((a, b) => (score(b) > score(a) ? b : a));
  return Object.fromEntries(best.options.map((o) => [o.name, o.value]));
}
