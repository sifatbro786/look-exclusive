import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "About us",
  description: `${siteConfig.name} sells sunglasses, power glasses, phones and accessories from a real showroom in ${siteConfig.showroom.mall}, Dhaka.`,
  alternates: { canonical: "/about" },
};

export default function About() {
  const s = siteConfig.showroom;
  const soc = siteConfig.social;
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="max-w-3xl">
        <h1 className="text-[32px] font-semibold leading-tight sm:text-[52px]">A real shop, now online</h1>
        {/* First draft. The client rewrites this in their own words before launch. */}
        <div className="mt-6 space-y-5 text-[18px] leading-relaxed text-ink-2">
          <p>
            {siteConfig.name} is a showroom at {s.mall}, {s.street}. We sell sunglasses, power glasses, mobile phones and the small things that go with them.
          </p>
          <p>
            Every frame on this site is in the shop. If you would rather try it on first, come by. If you live outside Dhaka, order here and pay when it reaches you.
          </p>
          <p>
            {soc.recommendPercent} percent of {soc.reviewCount} people who rated us on Facebook recommend us. We would like that to stay true.
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/shop" className="inline-flex h-12 items-center rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
            Shop now
          </Link>
          <Link href="/contact" className="inline-flex h-12 items-center rounded-full border border-ink px-8 text-[15.5px] font-semibold">
            Visit or call
          </Link>
        </div>
      </div>
    </div>
  );
}
