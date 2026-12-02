import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { formatTaka } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

// The hero is set like a Snellen eye chart: each line smaller than the last,
// with the acuity fraction on the left and the line number on the right.
const CHART = [
  { acuity: "20/200", text: "LOOK", size: "text-[clamp(4.25rem,15vw,9.75rem)] lg:text-[clamp(6rem,9.6vw,10rem)]" },
  { acuity: "20/100", text: "EXCLUSIVE", size: "text-[clamp(2rem,7.2vw,4.6rem)] lg:text-[clamp(3rem,4.6vw,4.9rem)]" },
  { acuity: "20/50", text: "FRAMES SHADES PHONES", size: "text-[clamp(0.95rem,2.7vw,1.95rem)]", spaced: true },
  { acuity: "20/20", text: "BASHUNDHARA CITY  LEVEL 5", size: "text-[clamp(0.62rem,1.2vw,0.85rem)]", spaced: true },
];

// Featured frame on the hang tag. A homepage setting in Phase 4.
const FEATURE = {
  href: "/product/chopard-rimless-violet",
  ref: "LE SG007",
  name: "Rimless violet",
  price: 3450,
  image: "/images/editorial/model-chopard-violet.jpg",
};

export default function Hero() {
  return (
    <section className="paper-grain relative overflow-hidden border-b border-line">
      {/* Full bleed: the photo runs to the viewport edge, the chart aligns with the 1400px content grid. */}
      <div className="grid lg:grid-cols-12">
        <div className="px-4 pb-10 pt-10 sm:px-6 lg:col-span-7 lg:border-r lg:border-line lg:pb-14 lg:pl-[max(1.5rem,calc((100vw-1400px)/2+1.5rem))] lg:pr-10 lg:pt-14">
          <h1 className="sr-only">{siteConfig.name}: sunglasses, power glasses, phones and accessories in Dhaka</h1>

          <div aria-hidden="true" className="select-none">
            {CHART.map((row, i) => (
              <div
                key={row.acuity}
                className="grid grid-cols-[3.2rem_1fr_1.25rem] items-center gap-2 border-b border-line/70 py-[0.35em] sm:grid-cols-[4rem_1fr_1.5rem]"
              >
                <span className="font-mono text-[10px] text-muted sm:text-[11px]">{row.acuity}</span>
                <span
                  className={`min-w-0 ${row.size} ${
                    row.spaced
                      ? "font-mono font-medium tracking-[0.32em] text-ink-2"
                      : "display"
                  } whitespace-nowrap text-center`}
                >
                  {row.text}
                </span>
                <span className="text-right font-mono text-[10px] text-muted sm:text-[11px]">{i + 1}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-md text-[16px] leading-relaxed text-ink-2">
              Sunglasses and power glasses picked one frame at a time, and phones from the same counter.
              Order here and pay when it reaches your door.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/shop/sunglasses"
                className="group inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-g15"
              >
                Shop sunglasses
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
              </Link>
              <Link
                href="/shop/power-glasses"
                className="inline-flex items-center border border-ink px-5 py-3.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                Power glasses
              </Link>
            </div>
          </div>

          {/* The red and green duochrome test from the optician's chair. */}
          <div className="mt-10 flex items-center gap-4" aria-hidden="true">
            <div className="flex font-mono text-[11px] font-medium">
              <span className="bg-duo-red px-3 py-1.5 tracking-[0.3em] text-ink">C O Z</span>
              <span className="bg-duo-green px-3 py-1.5 tracking-[0.3em] text-ink">E P D</span>
            </div>
            <span className="font-hand text-[17px] text-muted">which side looks sharper?</span>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto">
            <Image
              src={FEATURE.image}
              alt="Model wearing rimless violet gradient sunglasses"
              fill
              preload
              sizes="(min-width:1024px) 42vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
          </div>

          <p className="chart-label absolute bottom-4 left-4 bg-paper/90 px-2 py-1 text-[10px] text-ink-2">
            Fig. 1 &nbsp; Rimless, violet gradient
          </p>

          {/* Hang tag: the paper price tag tied to a frame's temple. */}
          <Link
            href={FEATURE.href}
            className="group absolute right-5 top-6 w-40 origin-top rotate-[5deg] transition-transform duration-500 ease-[var(--ease-lens)] hover:rotate-[1deg] sm:right-8 sm:w-44"
          >
            <svg className="mx-auto -mb-1 h-10 w-6 text-ink/60" viewBox="0 0 24 40" fill="none" aria-hidden="true">
              <path d="M12 0 C 4 12, 20 22, 12 40" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span className="block border border-ink/15 bg-card px-4 pb-4 pt-5 shadow-[0_1px_0_rgba(0,0,0,0.08)]">
              <span className="mx-auto mb-3 block size-2.5 rounded-full border border-ink/30 bg-paper" />
              <span className="chart-label block text-[9px] text-muted">Ref {FEATURE.ref}</span>
              <span className="mt-1 block font-hand text-[22px] leading-none text-ink">{FEATURE.name}</span>
              <span className="mt-3 flex items-center justify-between border-t border-dashed border-ink/25 pt-2 font-mono text-[13px] font-medium">
                {formatTaka(FEATURE.price)}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.75} />
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
