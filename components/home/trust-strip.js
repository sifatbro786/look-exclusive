import Link from "next/link";
import { ArrowUpRight, Banknote, Truck, RefreshCw, Glasses } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";

/**
 * Service promises as one deep-forest band instead of four equal icon boxes.
 * Left: why buying online here is safe (a real showroom exists). Right: the
 * four promises as a hairline-divided ledger. All figures come from
 * siteConfig.policies, so nothing here is hardcoded per client.
 */
export default function TrustStrip() {
  const { policies: p, showroom, contact } = siteConfig;
  const items = [
    { icon: Banknote, title: "Cash on delivery", note: "Pay when it arrives, anywhere in Bangladesh." },
    { icon: Truck, title: "Fast delivery", note: `Dhaka ${p.insideDhakaDays}. Rest of Bangladesh ${p.outsideDhakaDays}.` },
    { icon: RefreshCw, title: "Easy exchange", note: `Not the right fit? Exchange within ${p.exchangeDays} days.` },
    { icon: Glasses, title: "Power lenses", note: `Made to your prescription, from ${formatTaka(p.lensFrom)}.` },
  ];

  return (
    <section
      aria-label="Why shop with us"
      className="overflow-hidden rounded-[var(--radius-panel)] bg-forest text-ivory"
    >
      <div className="grid lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-14">
          <div>
            <h2 className="text-[32px] font-semibold leading-[1.08] sm:text-[44px]">
              Order from home.
              <br />
              The showroom stands behind every pair.
            </h2>
            <p className="mt-5 max-w-md text-[16.5px] leading-relaxed text-ivory/70">
              {showroom.mall}, Level {showroom.unit.level}. Walk in to try a frame, or have it delivered and exchange it if it is not right.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href={showroom.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[15.5px] font-semibold text-forest transition-colors hover:bg-ivory"
            >
              Visit the showroom
              <ArrowUpRight className="size-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
            </a>
            <a href={contact.phoneHref} className="text-[15.5px] text-ivory/80 underline decoration-ivory/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white">
              {contact.phone}
            </a>
          </div>
        </div>

        <ul className="grid border-t border-ivory/12 sm:grid-cols-2 lg:border-l lg:border-t-0">
          {items.map(({ icon: Icon, title, note }, i) => (
            <li
              key={title}
              className={`flex flex-col gap-5 border-ivory/12 p-8 sm:p-10 ${i > 0 ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""}`}
            >
              <span className="grid size-14 place-items-center rounded-full border border-brass/50 text-brass">
                <Icon className="size-6" strokeWidth={1.4} />
              </span>
              <div>
                <h3 className="text-[21px] font-medium leading-tight">{title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-ivory/65">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
