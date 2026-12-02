import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatTaka } from "@/lib/format";
import { powerLensOptions } from "@/data/seed/taxonomy";

const STEPS = [
  { n: "1", title: "Pick a frame", text: "Any frame marked with a power lens line can be fitted." },
  { n: "2", title: "Choose the lens", text: null },
  { n: "3", title: "Give us your power", text: "Type it from your prescription, or upload a clear photo of it. We check it before cutting." },
];

// A paper prescription card with handwritten values, the thing customers
// already have in their wallet. Values are illustrative.
function PrescriptionCard() {
  const rows = [
    { eye: "R", sph: "-1.25", cyl: "-0.50", axis: "180" },
    { eye: "L", sph: "-1.00", cyl: "-0.75", axis: "170" },
  ];
  return (
    <figure className="relative mx-auto w-full max-w-md -rotate-2 border border-ink/15 bg-card p-5 shadow-[0_18px_40px_-24px_rgba(13,14,14,0.45)] sm:p-7">
      <div className="flex items-start justify-between border-b border-ink/15 pb-3">
        <div>
          <p className="chart-label text-[10px] text-muted">Eye prescription</p>
          <p className="mt-1 text-sm font-semibold">Distance vision</p>
        </div>
        <span className="display text-3xl text-ink/80">Rx</span>
      </div>
      <table className="mt-4 w-full text-left">
        <thead>
          <tr className="font-mono text-[10.5px] text-muted">
            <th className="pb-2 font-normal" />
            <th className="pb-2 font-normal">SPH</th>
            <th className="pb-2 font-normal">CYL</th>
            <th className="pb-2 font-normal">AXIS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.eye} className="border-t border-dashed border-ink/20">
              <th className="py-2.5 font-mono text-xs font-medium">{r.eye}</th>
              {[r.sph, r.cyl, r.axis].map((v, i) => (
                <td key={i} className="py-1.5 font-hand text-[26px] leading-none text-[#22397f]">
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center justify-between border-t border-ink/15 pt-3">
        <p className="font-mono text-[11px] text-muted">
          PD <span className="font-hand text-[22px] text-[#22397f]">63</span>
        </p>
        <p className="font-hand text-[20px] text-[#22397f]">blue cut please</p>
      </div>
      <figcaption className="sr-only">Example of an eye prescription with SPH, CYL and AXIS values for each eye</figcaption>
    </figure>
  );
}

export default function PowerSteps() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-14 lg:grid-cols-12">
        <div className="order-2 lg:order-1 lg:col-span-5">
          <PrescriptionCard />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <p className="chart-label mb-4 flex items-center gap-3 text-muted">
            <span className="text-ink">06</span>
            <span className="h-px w-8 bg-ink/30" />
            Power glasses
          </p>
          <h2 className="display text-[clamp(1.9rem,4.4vw,3.4rem)]">Your power, in the frame you picked.</h2>

          <ol className="mt-10 space-y-7">
            {STEPS.map((s) => (
              <li key={s.n} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <span className="grid size-9 place-items-center rounded-full border border-ink font-mono text-sm">{s.n}</span>
                <div>
                  <h3 className="text-[17px] font-semibold">{s.title}</h3>
                  {s.text ? (
                    <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{s.text}</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line border-y border-line">
                      {powerLensOptions.map((o) => (
                        <li key={o.slug} className="flex items-baseline justify-between gap-4 py-2.5 text-[14px]">
                          <span>
                            <span className="font-medium">{o.name}</span>
                            <span className="text-muted">, {o.note.toLowerCase()}</span>
                          </span>
                          <span className="font-mono text-[13px]">{formatTaka(o.price)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>

          <Link
            href="/shop/power-glasses"
            className="group mt-10 inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-g15"
          >
            Browse power frames
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </section>
  );
}
