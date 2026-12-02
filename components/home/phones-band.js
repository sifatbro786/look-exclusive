import Link from "next/link";
import SectionHead from "@/components/ui/section-head";
import ProductRail from "./product-rail";
import AccessoryArt from "@/components/ui/accessory-art";
import { formatTaka } from "@/lib/format";

export default function PhonesBand({ phones, accessories }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-24">
        <SectionHead
          index="07"
          label="Phones"
          title="Phones, with the warranty written down."
          href="/shop/phones"
          linkLabel="All phones"
        />

        {/* Official vs unofficial is the first question BD buyers ask. Answer it before they inbox. */}
        <dl className="mb-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          <div className="bg-paper p-4 sm:p-5">
            <dt className="flex items-center gap-2 text-[14px] font-semibold">
              <span className="size-2 rounded-full bg-mint-ink" /> Official
            </dt>
            <dd className="mt-1 text-[13.5px] text-ink-2">Brand warranty in Bangladesh, usually 12 months, claimed at the service centre.</dd>
          </div>
          <div className="bg-paper p-4 sm:p-5">
            <dt className="flex items-center gap-2 text-[14px] font-semibold">
              <span className="size-2 rounded-full bg-tortoise" /> Unofficial
            </dt>
            <dd className="mt-1 text-[13.5px] text-ink-2">Imported set at a lower price, covered by our shop warranty. Each listing says which one it is.</dd>
          </div>
        </dl>

        <ProductRail products={phones} />

        <div className="mt-16">
          <div className="mb-5 flex items-end justify-between">
            <h3 className="display text-xl">The small things</h3>
            <Link href="/shop/accessories" className="border-b border-ink/40 pb-0.5 text-sm font-medium hover:border-ink">
              All accessories
            </Link>
          </div>
          <ul className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0">
            {accessories.map((a) => (
              <li key={a.id} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
                <Link href={a.href} className="group flex h-full flex-col border border-line bg-card p-4 transition-colors hover:border-ink">
                  <AccessoryArt art={a.art} className="mx-auto size-20 text-ink/75 transition-transform duration-500 group-hover:scale-105" />
                  <p className="mt-3 text-[13.5px] font-semibold leading-snug">{a.name}</p>
                  <p className="mt-auto pt-2 font-mono text-[12.5px]">{formatTaka(a.price)}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
