import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHead from "@/components/ui/section-head";
import AccessoryArt from "@/components/ui/accessory-art";

// Layout per category slug: [grid classes, image focus]. Asymmetric on purpose.
const LAYOUT = {
  sunglasses: "lg:col-span-8 lg:row-span-1",
  "power-glasses": "lg:col-span-4",
  phones: "lg:col-span-7",
  accessories: "lg:col-span-5",
};

function Label({ index, name, count, unit }) {
  return (
    <div className="absolute bottom-0 left-0 flex items-end gap-6 bg-paper px-4 pb-3.5 pt-3 sm:px-5">
      <div>
        <p className="font-mono text-[11px] text-muted">{index}</p>
        <p className="display mt-1 text-[clamp(1.35rem,2.3vw,2rem)] leading-none">{name}</p>
      </div>
      <p className="mb-0.5 flex items-center gap-1 whitespace-nowrap font-mono text-[11px] text-muted">
        {count} {unit}
        <ArrowUpRight className="size-3.5 text-ink transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.75} />
      </p>
    </div>
  );
}

export default function CounterCategories({ categories }) {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
      <SectionHead
        index="01"
        label="At the counter"
        title="Four things we sell, every one checked by hand."
      />

      <ul className="grid gap-3 sm:grid-cols-2 lg:auto-rows-[400px] lg:grid-cols-12">
        {categories.map((c, i) => (
          <li key={c.slug} className={`${LAYOUT[c.slug] ?? "lg:col-span-6"}`}>
            <Link
              href={`/shop/${c.slug}`}
              className="group relative block h-[320px] overflow-hidden border border-line bg-card sm:h-[360px] lg:h-full"
            >
              {c.image ? (
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 60vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-lens)] group-hover:scale-[1.04]"
                />
              ) : (
                <div className="absolute inset-0 grid grid-cols-3 items-center gap-2 bg-ink px-6 pb-16 text-mint">
                  <AccessoryArt art="charger" className="w-full" />
                  <AccessoryArt art="earbuds" className="w-full" />
                  <AccessoryArt art="case" className="w-full" />
                </div>
              )}
              <Label
                index={String(i + 1).padStart(2, "0")}
                name={c.shortName ?? c.name}
                count={c.count}
                unit={c.kind === "phone" ? "models" : c.kind === "accessory" ? "items" : "styles"}
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
