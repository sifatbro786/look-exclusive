import Image from "next/image";
import { MapPin, Phone, MessageCircle, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const btn =
  "inline-flex items-center justify-center gap-2 border border-paper/25 px-4 py-3 text-[13.5px] font-medium transition-colors hover:border-mint hover:text-mint";

export default function Showroom() {
  const { showroom, contact, social } = siteConfig;

  return (
    <section className="border-t border-line">
      <div className="grid lg:grid-cols-12">
        <div className="relative min-h-[420px] lg:col-span-4">
          <Image
            src="/images/editorial/showroom-wall.jpg"
            alt="The sunglasses wall at the Look Exclusive showroom"
            fill
            sizes="(min-width:1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>

        {/* Set like a mall directory sign: the three numbers people actually need. */}
        <div className="bg-ink px-5 py-12 text-paper sm:px-10 lg:col-span-5 lg:py-16 xl:px-14">
          <p className="chart-label flex items-center gap-3 text-paper/55">
            <span className="text-mint">08</span>
            <span className="h-px w-8 bg-paper/30" />
            Visit the counter
          </p>
          <h2 className="display mt-4 text-[clamp(1.8rem,3.6vw,2.8rem)]">{showroom.mall}</h2>

          <dl className="mt-8 grid grid-cols-3 border-y border-paper/20">
            {[
              ["Level", showroom.unit.level],
              ["Block", showroom.unit.block],
              ["Shop", showroom.unit.shop],
            ].map(([k, v], i) => (
              <div key={k} className={`py-5 ${i ? "border-l border-paper/20 pl-4 sm:pl-6" : ""}`}>
                <dt className="chart-label text-[10px] text-paper/50">{k}</dt>
                <dd className="display mt-1 text-[clamp(2.4rem,6vw,4rem)] text-mint">{v}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 text-[14px] text-paper/70">
            {showroom.street}. Open {showroom.hours}.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <a href={showroom.mapsHref} target="_blank" rel="noopener noreferrer" className={`${btn} col-span-2 border-mint bg-mint text-ink hover:bg-transparent`}>
              <MapPin className="size-4" strokeWidth={1.75} /> Directions
            </a>
            <a href={contact.phoneHref} className={btn}>
              <Phone className="size-4" strokeWidth={1.75} /> Call
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={btn}>
              <MessageCircle className="size-4" strokeWidth={1.75} /> WhatsApp
            </a>
            <a href={contact.messengerHref} target="_blank" rel="noopener noreferrer" className={`${btn} col-span-2 sm:col-span-1`}>
              <Send className="size-4" strokeWidth={1.75} /> Messenger
            </a>
          </div>
        </div>

        {/* Real numbers from the Facebook page. No invented testimonials. */}
        <div className="flex flex-col justify-between gap-10 bg-paper-2 px-5 py-12 sm:px-10 lg:col-span-3 lg:py-16">
          <div>
            <p className="display text-[clamp(4rem,9vw,6.5rem)] leading-none">{social.recommendPercent}%</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">
              of {social.reviewCount} people who reviewed us on Facebook recommend Look Exclusive.
            </p>
          </div>
          <div>
            <p className="display text-4xl">{social.followers}</p>
            <p className="mt-1 text-[14px] text-ink-2">people follow the page for new arrivals.</p>
            <a
              href={contact.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block border-b border-ink/40 pb-0.5 text-sm font-medium hover:border-ink"
            >
              Read the reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
