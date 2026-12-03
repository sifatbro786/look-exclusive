import { formatTaka } from "@/lib/format";

/** Totals block shared by /cart and /checkout. `calc` is the calculate response. */
export default function OrderSummary({ calc, loading = false }) {
  if (!calc) return null;
  const row = "flex items-baseline justify-between py-1.5 text-[15px]";
  return (
    <dl className={loading ? "opacity-60 transition-opacity" : "transition-opacity"}>
      <div className={row}>
        <dt className="text-ink-2">Subtotal</dt>
        <dd className="tabular-nums">{formatTaka(calc.subtotal)}</dd>
      </div>
      <div className={row}>
        <dt className="text-ink-2">Delivery</dt>
        <dd className="tabular-nums">
          {!calc.shippingKnown ? <span className="text-muted">Added once you choose a district</span> : calc.freeShipping ? "Free" : formatTaka(calc.shipping)}
        </dd>
      </div>
      {calc.discount > 0 && (
        <div className={row}>
          <dt className="text-ink-2">Discount</dt>
          <dd className="tabular-nums text-brand">-{formatTaka(calc.discount)}</dd>
        </div>
      )}
      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-3.5">
        <dt className="text-[16px] font-semibold">Total</dt>
        <dd className="text-[22px] font-semibold tabular-nums">{formatTaka(calc.total)}</dd>
      </div>
    </dl>
  );
}
