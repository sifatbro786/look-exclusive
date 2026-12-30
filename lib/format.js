// Money and number formatting. BDT only; the symbol lives here and nowhere else.

const taka = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** 23999 -> "৳ 23,999". en-IN grouping matches how BD shops write prices (1,23,999). */
export function formatTaka(amount) {
  if (amount == null || Number.isNaN(Number(amount))) return "";
  return `৳ ${taka.format(Math.round(Number(amount)))}`;
}

/** Same grouping without the symbol, for tables whose caption names the currency. */
export const formatNumber = (n) => taka.format(Math.round(Number(n)));

export function discountPercent(price, compareAtPrice) {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/** Frame size the way opticians print it on the temple: 52□20 145. */
export function formatFrameSize(m) {
  if (!m?.lens) return "";
  return `${m.lens}□${m.bridge ?? ""} ${m.temple ?? ""}`.trim();
}
