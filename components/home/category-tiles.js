import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import AccessoryArt from "@/components/ui/accessory-art";
import SectionTitle from "@/components/ui/section-title";

// The model shots sell sunglasses better than a still life, so the tiles use
// them where they exist.
const TILE_IMAGE = {
  sunglasses: "/images/editorial/model-rimless-smoke.jpg",
  "power-glasses": "/images/products/eg-tedbaker-tortoise.jpg",
  phones: "/images/products/ph-a26-white.jpg",
};

export default function CategoryTiles({ categories }) {
  return (
    <section>
      <SectionTitle title="Shop by category" />
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {categories.map((c) => {
          const img = TILE_IMAGE[c.slug] ?? c.image;
          return (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-surface">
                {img ? (
                  <Image
                    src={img}
                    alt=""
                    fill
                    sizes="(min-width:1024px) 25vw, 50vw"
                    className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="absolute inset-0 grid grid-cols-2 place-items-center gap-2 p-8 pb-20 text-ink/55">
                    <AccessoryArt art="charger" className="w-full" />
                    <AccessoryArt art="earbuds" className="w-full" />
                    <AccessoryArt art="cable" className="w-full" />
                    <AccessoryArt art="case" className="w-full" />
                  </div>
                )}
                <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-white py-2 pl-4 pr-2 text-[14px] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.08)]">
                  {c.shortName ?? c.name}
                  <span className="grid size-7 place-items-center rounded-full bg-surface transition-colors group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="size-4" strokeWidth={1.75} />
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
