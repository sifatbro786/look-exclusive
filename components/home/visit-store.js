import Image from "next/image";
import { MapPin, Phone, MessageCircle, Clock, Star } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function VisitStore() {
  const { showroom, contact, social } = siteConfig;

  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <div className="relative min-h-[320px] overflow-hidden rounded-[var(--radius-panel)] bg-surface">
        <Image
          src="/images/editorial/showroom-wall.jpg"
          alt="Sunglasses display wall at the Look Exclusive showroom"
          fill
          sizes="(min-width:1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-between gap-8 rounded-[var(--radius-panel)] bg-mint-100 p-6 sm:p-10">
        <div>
          <h2 className="text-[30px] font-semibold leading-[1.1] sm:text-[42px]">Try them on at our showroom</h2>
          <ul className="mt-6 space-y-3.5 text-[16px] text-ink-2">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
              <span>
                Level {showroom.unit.level}, Block {showroom.unit.block}, Shop {showroom.unit.shop}
                <br />
                {showroom.mall}, {showroom.street}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
              {showroom.hours}
            </li>
          </ul>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href={showroom.mapsHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-medium text-white hover:bg-brand">
              <MapPin className="size-4" strokeWidth={1.75} /> Get directions
            </a>
            <a href={contact.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-[15px] font-medium hover:border-ink">
              <Phone className="size-4" strokeWidth={1.75} /> Call
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-2.5 text-[15px] font-medium hover:border-ink">
              <MessageCircle className="size-4" strokeWidth={1.75} /> WhatsApp
            </a>
          </div>
        </div>

        {/* Real numbers from the Facebook page. No invented testimonials. */}
        <a
          href={contact.facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-4 transition-shadow hover:shadow-sm"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint-200">
            <Star className="size-5" strokeWidth={1.75} fill="currentColor" />
          </span>
          <span className="text-[15.5px]">
            <span className="font-semibold">{social.recommendPercent}% recommend us</span>
            <span className="block text-muted">
              {social.reviewCount} reviews and {social.followers} followers on Facebook
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
