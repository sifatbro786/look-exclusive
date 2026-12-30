"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { Check, FileUp, X } from "lucide-react";
import LensPriceTable from "./lens-price-table";
import { formatTaka } from "@/lib/format";
import { brandsFor, packagesFor, quoteLens, resolveLens } from "@/lib/lens/pricing";
import { ADD_OPTIONS, CYL_OPTIONS, RX_FILE_MAX, RX_FILE_TYPES, SPH_OPTIONS, prescriptionSummary } from "@/lib/store/prescription";

const field =
  "w-full rounded-xl border bg-white px-3 py-2.5 text-[15px] outline-none transition-colors focus:border-ink";

function Err({ children }) {
  return children ? <p className="mt-1 text-[13px] text-sale">{children}</p> : null;
}

/**
 * The option lists run from -12 to +12, so the common low powers sit in the
 * middle of a 97 row menu. Grouped by sign and counted up from zero, -1.25 is
 * the fifth row under Minus.
 */
function groupBySign(options) {
  const minus = options.filter((o) => Number(o.value) < 0).reverse();
  const plus = options.filter((o) => Number(o.value) > 0);
  const zero = options.filter((o) => Number(o.value) === 0);
  return { zero, minus, plus };
}
const SPH_GROUPS = groupBySign(SPH_OPTIONS);
const CYL_GROUPS = groupBySign(CYL_OPTIONS);

const optionList = (options) =>
  options.map((o) => (
    <option key={o.value} value={o.value}>
      {o.value}
    </option>
  ));

function Select({ label, value, options, groups, onChange, error, optional = false }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[13px] font-medium text-ink-2">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${field} ${error ? "border-sale" : "border-line"}`}>
        <option value="">{optional ? "None" : "Select"}</option>
        {groups ? (
          <>
            {optionList(groups.zero)}
            <optgroup label="Minus (-)">{optionList(groups.minus)}</optgroup>
            <optgroup label="Plus (+)">{optionList(groups.plus)}</optgroup>
          </>
        ) : (
          optionList(options)
        )}
      </select>
      <Err>{error}</Err>
    </label>
  );
}

function Eye({ title, eye, side, errors, onChange, withAdd }) {
  const set = (key) => (v) => onChange({ ...eye, [key]: v });
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-line">
      <p className="mb-3 text-[15px] font-semibold">{title}</p>
      <div className={`grid gap-3 ${withAdd ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
        <Select label="SPH" value={eye.sph} groups={SPH_GROUPS} onChange={set("sph")} error={errors[`${side}.sph`]} />
        <Select label="CYL" value={eye.cyl} groups={CYL_GROUPS} onChange={set("cyl")} optional />
        <label className="block">
          <span className="mb-1 block text-[13px] font-medium text-ink-2">AXIS</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={180}
            value={eye.axis}
            onChange={(e) => set("axis")(e.target.value)}
            placeholder="1-180"
            className={`${field} ${errors[`${side}.axis`] ? "border-sale" : "border-line"}`}
          />
          <Err>{errors[`${side}.axis`]}</Err>
        </label>
        {withAdd && <Select label="ADD" value={eye.add} options={ADD_OPTIONS} onChange={set("add")} error={errors[`${side}.add`]} />}
      </div>
    </div>
  );
}

const METHODS = [
  ["type", "Type my power"],
  ["upload", "Upload prescription"],
  ["later", "Send it later"],
];

function powerSummary(rx, quote) {
  if (rx.method === "upload") return rx.file ? rx.file.name : "";
  if (rx.method === "later") return "We take it by phone";
  return quote?.status === "estimate" ? "" : prescriptionSummary(rx);
}

const RADIO_OFF = "border-transparent bg-white/70 hover:bg-white";

function Dot({ on }) {
  return (
    <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${on ? "border-forest bg-forest text-ivory" : "border-ink/30"}`}>
      {on && <Check className="size-3" strokeWidth={3} />}
    </span>
  );
}

/** One choice in a list: dot, name and note, price on the right. */
function Choice({ on, name, note, price, onClick }) {
  return (
    <li>
      <button
        type="button"
        role="radio"
        aria-checked={on}
        onClick={onClick}
        className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors ${on ? "border-forest bg-white" : RADIO_OFF}`}
      >
        <Dot on={on} />
        <span className="min-w-0 flex-1">
          <span className="block text-[15.5px] font-medium">{name}</span>
          <span className="block text-[14px] text-ink-2">{note}</span>
        </span>
        <span className="shrink-0 text-[15px] font-medium tabular-nums">{price}</span>
      </button>
    </li>
  );
}

/** A step that folds to one summary line once it is answered. */
function Step({ title, summary, open, locked, onOpen, headingRef, children }) {
  return (
    <div className="border-t border-ink/10 py-5 first-of-type:mt-5 last:pb-0">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 ref={open ? headingRef : undefined} tabIndex={-1} className={`scroll-mt-32 text-[16px] font-semibold outline-none ${locked ? "text-muted" : ""}`}>
            {title}
          </h3>
          {!open && summary && <p className="mt-0.5 text-[15px] text-ink-2">{summary}</p>}
        </div>
        {!open && !locked && (
          <button type="button" onClick={onOpen} className="-my-2 shrink-0 py-2 text-[14.5px] text-brand underline underline-offset-4 hover:text-ink">
            {summary ? "Change" : "Choose"}
            <span className="sr-only"> {title.toLowerCase()}</span>
          </button>
        )}
      </div>
      {open && <div className="mt-3.5">{children}</div>}
    </div>
  );
}

/** What the price under the eye power form means right now. */
function PriceNote({ quote, rx }) {
  if (quote.status === "quote") {
    return (
      <>
        <p className="text-[15.5px] font-semibold">This power is a special order</p>
        <p className="mt-0.5 text-[14.5px] text-ink-2">It is outside the price list for this lens. Send it to us on WhatsApp below and we tell you the price, or try another lens.</p>
      </>
    );
  }
  const text = {
    final: quote.surcharge ? `${formatTaka(quote.base)} lens + ${formatTaka(quote.surcharge)} for your power` : "Standard power, nothing extra to pay",
    type: "Choose SPH for both eyes to see your exact price",
    upload: "We read your prescription and confirm the final price by phone",
    later: "We take your power by phone and confirm the final price then",
  }[quote.status === "final" ? "final" : rx.method];
  return (
    <div className="flex items-baseline justify-between gap-4">
      <div>
        <p className="text-[15.5px] font-semibold">{quote.status === "final" ? "Your lens price" : "Lens price from"}</p>
        <p className="mt-0.5 text-[14.5px] text-ink-2">{text}</p>
      </div>
      <p className="shrink-0 text-[20px] font-semibold tabular-nums">{formatTaka(quote.price)}</p>
    </div>
  );
}

/**
 * Lens choice for power glasses in up to three steps: lens type, brand and
 * lens, eye power. Controlled: the parent owns type, lens, rx and the open
 * step, so "Add to cart" can validate them and reopen the step that needs work.
 *
 * What is shown comes only from the catalogue (types, brands, packages, grids),
 * so the admin can add a brand or a lens without a code change.
 */
const PowerLens = forwardRef(function PowerLens(
  { catalogue, type, onType, lens, onLens, rx, onRx, quote, errors, step, onStep, frameOnlyNote },
  ref,
) {
  const fileInput = useRef(null);
  const heading = useRef(null);
  const moved = useRef(false);
  const [brandTab, setBrandTab] = useState(null);

  // Folding a step moves everything under it. Keep the step that just opened in
  // view and give it focus, because the button that was pressed is gone.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    const el = heading.current;
    if (!el) return;
    el.focus({ preventScroll: true });
    const { top } = el.getBoundingClientRect();
    if (top < 100 || top > window.innerHeight * 0.7) el.scrollIntoView({ block: "start" });
  }, [step]);

  const go = (next) => {
    moved.current = true;
    onStep(next);
  };

  const brands = type ? brandsFor(catalogue, type.slug) : [];
  const packages = type ? packagesFor(catalogue, type.slug) : [];
  const brand = brands.find((b) => b.slug === brandTab) ?? brands.find((b) => b.slug === lens?.brand.slug) ?? brands[0];
  const hasLensStep = packages.length > 1;
  const hasPowerStep = Boolean(type) && type.rx !== "none";

  const pickType = (next) => {
    const same = next?.slug === type?.slug;
    if (!same) {
      setBrandTab(null);
      onType(next);
    }
    if (next && packagesFor(catalogue, next.slug).length > 1) go(same && lens && next.rx !== "none" ? "power" : "lens");
  };

  const pickFile = (file) => {
    if (!file) return onRx({ ...rx, file: null });
    onRx({ ...rx, file: { name: file.name, size: file.size, type: file.type } });
  };

  /** Package price for the power typed so far, so lenses compare on the real price. */
  const priceOf = (p) => {
    const q = quoteLens(resolveLens(catalogue, p.slug), rx);
    return { text: q.price == null ? "Ask us" : formatTaka(q.price), off: q.price == null, raised: q.surcharge > 0 };
  };
  const listed = brand ? packages.filter((p) => p.brand === brand.slug).map((p) => ({ ...p, ...priceOf(p) })) : [];

  return (
    <section ref={ref} aria-label="Lenses" className="scroll-mt-28 rounded-[var(--radius-panel)] bg-mint-100 p-5 sm:p-7">
      <h2 className="text-[19px] font-semibold">Lenses</h2>
      <p className="mt-1 text-[15px] text-ink-2">Have this frame fitted with your own power, or take the frame alone.</p>

      <Step title="Lens type" summary={type?.name ?? "Frame only"} open={step === "type"} onOpen={() => go("type")} headingRef={heading}>
        <ul className="space-y-2.5" role="radiogroup" aria-label="Lens type">
          <Choice on={!type} name="Frame only" note={frameOnlyNote} price="" onClick={() => pickType(null)} />
          {catalogue.types.map((t) => {
            const from = Math.min(...packagesFor(catalogue, t.slug).map((p) => p.price));
            // A type with no active lens in the admin must not be offered.
            if (!Number.isFinite(from)) return null;
            const single = packagesFor(catalogue, t.slug).length === 1;
            return (
              <Choice
                key={t.slug}
                on={type?.slug === t.slug}
                name={t.name}
                note={t.note}
                price={single ? `+ ${formatTaka(from)}` : `from ${formatTaka(from)}`}
                onClick={() => pickType(t)}
              />
            );
          })}
        </ul>
      </Step>

      {hasLensStep && (
        <Step
          title="Brand and lens"
          summary={lens ? `${lens.brand.name}, ${lens.name}` : ""}
          open={step === "lens"}
          onOpen={() => go("lens")}
          headingRef={heading}
        >
          <div role="radiogroup" aria-label="Lens brand" className="grid grid-cols-3 gap-2">
            {brands.map((b) => {
              const on = b.slug === brand.slug;
              return (
                <button
                  key={b.slug}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setBrandTab(b.slug)}
                  className={`rounded-2xl border px-2 py-2.5 text-center transition-colors ${
                    on ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink"
                  }`}
                >
                  <span className="block text-[14.5px] font-semibold leading-tight">{b.name}</span>
                  <span className={`mt-0.5 block text-[12.5px] tabular-nums ${on ? "text-ivory/80" : "text-ink-2"}`}>from {formatTaka(b.from)}</span>
                </button>
              );
            })}
          </div>
          <ul className="mt-3 space-y-2.5" role="radiogroup" aria-label={`${brand.name} lenses`}>
            {listed.map((p) => (
              <Choice key={p.slug} on={lens?.slug === p.slug} name={p.name} note={p.note} price={p.text} onClick={() => onLens(p.slug)} />
            ))}
          </ul>
          <p className="mt-3 text-[13.5px] text-ink-2">
            {listed.every((p) => p.off)
              ? `${brand.name} has no list price for your power. Try another brand or ask us.`
              : `Ready in ${brand.readyIn}. ${listed.some((p) => p.raised) ? "Prices include the extra for your power." : "Prices are for both lenses in standard power."}`}
          </p>
          <Err>{errors.lens}</Err>
          {hasPowerStep && (
            <button
              type="button"
              disabled={!lens}
              onClick={() => go("power")}
              className="mt-4 h-12 w-full rounded-full bg-forest px-6 text-[15.5px] font-semibold text-ivory transition-colors hover:bg-forest-2 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-muted"
            >
              {lens ? "Continue to eye power" : "Choose a lens to continue"}
            </button>
          )}
        </Step>
      )}

      {hasPowerStep && (
        <Step title="Your eye power" open={step === "power"} locked={!lens} summary={lens && step !== "power" ? powerSummary(rx, quote) : ""} onOpen={() => go("power")} headingRef={heading}>
          <div role="radiogroup" aria-label="How to send your power" className="flex flex-wrap gap-2">
            {METHODS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={rx.method === key}
                onClick={() => onRx({ ...rx, method: key })}
                className={`rounded-full border px-4 py-2 text-[14.5px] transition-colors ${
                  rx.method === key ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {rx.method === "type" && (
            <div className="mt-4 space-y-3">
              <Eye title="Right eye (OD)" eye={rx.right} side="right" errors={errors} withAdd={type.rx === "progressive"} onChange={(right) => onRx({ ...rx, right })} />
              <Eye title="Left eye (OS)" eye={rx.left} side="left" errors={errors} withAdd={type.rx === "progressive"} onChange={(left) => onRx({ ...rx, left })} />
              <div className="flex flex-wrap items-end justify-between gap-4">
                <label className="block w-40">
                  <span className="mb-1 block text-[13px] font-medium text-ink-2">PD (mm), optional</span>
                  <input
                    type="number"
                    inputMode="decimal"
                    min={40}
                    max={80}
                    step="0.5"
                    value={rx.pd}
                    onChange={(e) => onRx({ ...rx, pd: e.target.value })}
                    placeholder="e.g. 63"
                    className={`${field} ${errors.pd ? "border-sale" : "border-line"}`}
                  />
                  <Err>{errors.pd}</Err>
                </label>
                <button
                  type="button"
                  onClick={() => onRx({ ...rx, left: { ...rx.right } })}
                  className="text-[14.5px] text-brand underline underline-offset-4 hover:text-ink"
                >
                  Copy right eye to left
                </button>
              </div>
              <p className="text-[13.5px] text-ink-2">
                SPH is the main number on your prescription. CYL and AXIS are for astigmatism, leave them empty if yours has none.
                {type.rx === "progressive" ? " ADD is the extra power for reading." : ""} We call you to confirm before cutting the lens.
              </p>
            </div>
          )}

          {rx.method === "upload" && (
            <div className="mt-4">
              <label className="relative flex cursor-pointer items-center gap-4 rounded-2xl border border-dashed border-ink/30 bg-white px-5 py-5 transition-colors focus-within:border-ink hover:border-ink">
                <FileUp className="size-6 shrink-0 text-brand" strokeWidth={1.5} />
                <span className="min-w-0 flex-1 text-[15px]">
                  {rx.file ? (
                    <>
                      <span className="block truncate font-medium">{rx.file.name}</span>
                      <span className="text-ink-2">{(rx.file.size / 1024).toFixed(0)} KB</span>
                    </>
                  ) : (
                    <>
                      <span className="block font-medium">Choose a photo of your prescription</span>
                      <span className="text-ink-2">JPG, PNG, WebP or PDF, up to {RX_FILE_MAX / 1024 / 1024} MB</span>
                    </>
                  )}
                </span>
                <input
                  ref={fileInput}
                  type="file"
                  accept={RX_FILE_TYPES.join(",")}
                  onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                  aria-label="Prescription photo"
                />
              </label>
              {rx.file && (
                <button
                  type="button"
                  onClick={() => {
                    if (fileInput.current) fileInput.current.value = "";
                    pickFile(null);
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 text-[14.5px] text-brand underline underline-offset-4"
                >
                  <X className="size-3.5" strokeWidth={2} /> Remove file
                </button>
              )}
              <Err>{errors.file}</Err>
            </div>
          )}

          {rx.method === "later" && (
            <p className="mt-4 rounded-2xl bg-white px-5 py-4 text-[15px] text-ink-2">
              No problem. We call you after you order to take your power, and the lens is only cut once you confirm it.
            </p>
          )}

          {lens?.grid && (
            <div className="mt-4 space-y-3">
              <div className="rounded-2xl bg-white px-4 py-3.5 ring-1 ring-line" aria-live="polite">
                <PriceNote quote={quote} rx={rx} />
              </div>
              <LensPriceTable grid={lens.grid} quote={quote} />
            </div>
          )}
        </Step>
      )}
    </section>
  );
});

export default PowerLens;
