"use client";

import { forwardRef, useRef } from "react";
import { Check, FileUp, X } from "lucide-react";
import { formatTaka } from "@/lib/format";
import { ADD_OPTIONS, CYL_OPTIONS, RX_FILE_MAX, RX_FILE_TYPES, SPH_OPTIONS } from "@/lib/store/prescription";

const field =
  "w-full rounded-xl border bg-white px-3 py-2.5 text-[15px] outline-none transition-colors focus:border-ink";

function Err({ children }) {
  return children ? <p className="mt-1 text-[13px] text-sale">{children}</p> : null;
}

function Select({ label, value, options, onChange, error, optional = false }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[13px] font-medium text-ink-2">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${field} ${error ? "border-sale" : "border-line"}`}>
        <option value="">{optional ? "None" : "Select"}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <Err>{error}</Err>
    </label>
  );
}

function Eye({ title, eye, side, errors, onChange }) {
  const set = (key) => (v) => onChange({ ...eye, [key]: v });
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-line">
      <p className="mb-3 text-[15px] font-semibold">{title}</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Select label="SPH" value={eye.sph} options={SPH_OPTIONS} onChange={set("sph")} error={errors[`${side}.sph`]} />
        <Select label="CYL" value={eye.cyl} options={CYL_OPTIONS} onChange={set("cyl")} optional />
        <label className="block">
          <span className="mb-1 block text-[13px] font-medium text-ink-2">AXIS</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={180}
            value={eye.axis}
            onChange={(e) => set("axis")(e.target.value)}
            placeholder="1 to 180"
            className={`${field} ${errors[`${side}.axis`] ? "border-sale" : "border-line"}`}
          />
          <Err>{errors[`${side}.axis`]}</Err>
        </label>
        <Select label="ADD" value={eye.add} options={ADD_OPTIONS} onChange={set("add")} error={errors[`${side}.add`]} optional />
      </div>
    </div>
  );
}

/**
 * Lens choice and eye power for power glasses. Controlled: the parent owns the
 * state so "Add to cart" can validate it and put it on the cart line.
 */
const PowerLens = forwardRef(function PowerLens({ lensOptions, lens, onLens, rx, onRx, errors, frameOnlyNote }, ref) {
  const fileInput = useRef(null);
  const methods = [
    ["type", "Type my power"],
    ["upload", "Upload prescription"],
    ["later", "Send it later"],
  ];

  const pickFile = (file) => {
    if (!file) return onRx({ ...rx, file: null });
    onRx({ ...rx, file: { name: file.name, size: file.size, type: file.type } });
  };

  return (
    <section ref={ref} aria-label="Lenses" className="rounded-[var(--radius-panel)] bg-mint-100 p-5 sm:p-7">
      <h2 className="text-[19px] font-semibold">Lenses</h2>
      <p className="mt-1 text-[15px] text-ink-2">Have this frame fitted with your own power, or take the frame alone.</p>

      <ul className="mt-5 space-y-2.5" role="radiogroup" aria-label="Lens type">
        {[{ slug: null, name: "Frame only", note: frameOnlyNote, price: 0 }, ...lensOptions].map((o) => {
          const on = lens === o.slug;
          return (
            <li key={o.slug ?? "none"}>
              <button
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onLens(o.slug)}
                className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition-colors ${
                  on ? "border-forest bg-white" : "border-transparent bg-white/70 hover:bg-white"
                }`}
              >
                <span className={`grid size-5 shrink-0 place-items-center rounded-full border ${on ? "border-forest bg-forest text-ivory" : "border-ink/30"}`}>
                  {on && <Check className="size-3" strokeWidth={3} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15.5px] font-medium">{o.name}</span>
                  <span className="block text-[14px] text-ink-2">{o.note}</span>
                </span>
                <span className="shrink-0 text-[15.5px] font-medium tabular-nums">{o.price ? `+ ${formatTaka(o.price)}` : "Included"}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {lens && (
        <div className="mt-7">
          <h3 className="text-[16px] font-semibold">Your eye power</h3>
          <div role="radiogroup" aria-label="How to send your power" className="mt-3 flex flex-wrap gap-2">
            {methods.map(([key, label]) => (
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
            <div className="mt-5 space-y-3">
              <Eye title="Right eye (OD)" eye={rx.right} side="right" errors={errors} onChange={(right) => onRx({ ...rx, right })} />
              <Eye title="Left eye (OS)" eye={rx.left} side="left" errors={errors} onChange={(left) => onRx({ ...rx, left })} />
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
                SPH is the main number on your prescription, CYL and AXIS appear for astigmatism, ADD is for reading. We call you to confirm before cutting the lens.
              </p>
            </div>
          )}

          {rx.method === "upload" && (
            <div className="mt-5">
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
            <p className="mt-5 rounded-2xl bg-white px-5 py-4 text-[15px] text-ink-2">
              No problem. We call you after you order to take your power, and the lens is only cut once you confirm it.
            </p>
          )}
        </div>
      )}
    </section>
  );
});

export default PowerLens;
