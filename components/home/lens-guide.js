import Link from "next/link";
import Image from "next/image";
import SectionHead from "@/components/ui/section-head";

// The same photo seen through three lenses. Pure CSS: a glare band for a
// plain UV400 lens, glare removed and contrast lifted for polarized, and the
// faint amber cast a blue cut coating gives.
const LENSES = [
  {
    key: "uv400",
    name: "UV400",
    line: "Blocks UVA and UVB. The baseline every pair here meets.",
    goodFor: "Everyday, city, travel",
    href: "/shop/sunglasses?lens=uv400",
    imgClass: "brightness-[0.78]",
    overlay: (
      <span
        className="absolute -inset-x-10 top-[30%] h-[34%] -rotate-[18deg] mix-blend-screen blur-[3px]"
        style={{ background: "linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.55) 35%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0.55) 65%, transparent 100%)" }}
      />
    ),
  },
  {
    key: "polarized",
    name: "Polarized",
    line: "Filters the flat glare bouncing off roads, water and glass.",
    goodFor: "Driving, bikes, beach",
    href: "/shop/sunglasses?lens=polarized",
    imgClass: "brightness-[0.72] contrast-125 saturate-[1.25]",
    overlay: null,
  },
  {
    key: "blue-cut",
    name: "Blue cut",
    line: "A clear power lens with a coating for long screen hours.",
    goodFor: "Office, study, phones",
    href: "/shop/power-glasses",
    imgClass: "sepia-[0.18] saturate-[0.9]",
    overlay: <span className="absolute inset-0 bg-[#f4d27a]/15" />,
  },
];

export default function LensGuide() {
  return (
    <section className="bg-g15 text-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          index="05"
          label="Lens guide"
          tone="dark"
          title="Pick the lens before the frame."
          intro="Same counter, three lenses. This is roughly what each one does to the light reaching your eyes."
        />

        <ul className="grid gap-10 sm:grid-cols-3 sm:gap-6">
          {LENSES.map((l, i) => (
            <li key={l.key}>
              <Link href={l.href} className="group block">
                <div className="relative mx-auto aspect-square w-[62%] overflow-hidden rounded-full ring-1 ring-paper/25 transition-transform duration-700 ease-[var(--ease-lens)] group-hover:scale-[1.03] sm:w-[86%]">
                  <Image
                    src="/images/editorial/counter-still.jpg"
                    alt=""
                    fill
                    sizes="(min-width:640px) 28vw, 78vw"
                    className={`object-cover object-[62%_50%] ${l.imgClass}`}
                  />
                  {l.overlay}
                  {/* Lens edge highlight */}
                  <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_6px_rgba(0,0,0,0.25),inset_0_10px_30px_rgba(255,255,255,0.12)]" />
                </div>
                <div className="mt-6 border-t border-paper/20 pt-4">
                  <p className="flex items-baseline justify-between">
                    <span className="display text-2xl">{l.name}</span>
                    <span className="font-mono text-[11px] text-mint">L{i + 1}</span>
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-paper/75">{l.line}</p>
                  <p className="chart-label mt-3 text-[10px] text-paper/50">Good for: {l.goodFor}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
