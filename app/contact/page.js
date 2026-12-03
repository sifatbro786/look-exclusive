import { Phone, MessageCircle, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import WhatsappForm from "@/components/contact/whatsapp-form";

export const metadata = {
  title: "Contact",
  description: `Call, message or visit ${siteConfig.name} at ${siteConfig.showroom.mall}, Dhaka.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const c = siteConfig.contact;
  const s = siteConfig.showroom;
  const channels = [
    [Phone, "Call us", c.phone, c.phoneHref, "Fastest for orders and power glasses"],
    [MessageCircle, "WhatsApp", c.whatsapp, c.whatsappHref, "Send photos, share a prescription"],
    [MessageCircle, "Messenger", "Our Facebook page", c.messengerHref, `${siteConfig.social.followers} people follow us`],
    [Mail, "Email", c.email, `mailto:${c.email}`, "For anything that is not urgent"],
  ];
  const mapQuery = encodeURIComponent(`${s.mall} ${s.street}`);

  return (
    <div className="mx-auto max-w-[1520px] space-y-4 px-3 py-6 sm:space-y-6 sm:px-8 sm:py-10 lg:px-10">
      {/* Channels */}
      <section className="overflow-hidden rounded-[var(--radius-panel)] bg-forest text-ivory">
        <div className="grid lg:grid-cols-[1.05fr_1fr]">
          <div className="p-7 sm:p-12 lg:p-14">
            <p className="text-[14px] font-medium uppercase tracking-[0.14em] text-brass">Contact</p>
            <h1 className="mt-4 max-w-xl text-[36px] font-semibold leading-[1.05] sm:text-[56px]">Talk to a person, not a form.</h1>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ivory/70">
              Choosing a frame, checking a prescription or tracking a parcel. Reach the shop the way that suits you.
            </p>
            <p className="mt-8 flex items-center gap-2.5 text-[15px] text-ivory/80">
              <Clock className="size-4.5 text-brass" strokeWidth={1.75} /> {s.hours}
            </p>
          </div>
          <ul className="grid border-t border-ivory/12 lg:border-l lg:border-t-0">
            {channels.map(([Icon, label, value, href, note], i) => (
              <li key={label} className={i > 0 ? "border-t border-ivory/12" : ""}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-5 px-7 py-6 transition-colors hover:bg-ivory/[0.05] sm:px-10"
                >
                  <span className="grid size-13 shrink-0 place-items-center rounded-full border border-brass/50 text-brass">
                    <Icon className="size-5.5" strokeWidth={1.6} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] text-ivory/60">{label}</span>
                    <span className="block truncate text-[20px] font-medium">{value}</span>
                    <span className="block text-[13.5px] text-ivory/55">{note}</span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-ivory/40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass" strokeWidth={1.8} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Message + showroom */}
      <section className="grid gap-4 sm:gap-6 lg:grid-cols-2">
        <div className="rounded-[var(--radius-panel)] bg-surface p-7 sm:p-11">
          <h2 className="text-[28px] font-semibold leading-tight sm:text-[34px]">Send us a message</h2>
          <p className="mb-7 mt-2 text-[16px] text-ink-2">We usually reply within the hour during shop hours.</p>
          <WhatsappForm />
        </div>

        <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white">
          <div className="relative aspect-[16/10] bg-surface">
            <iframe
              title="Showroom location map"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0"
            />
          </div>
          <div className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
            <div className="flex gap-4">
              <MapPin className="mt-1 size-6 shrink-0 text-brand" strokeWidth={1.6} />
              <div>
                <h2 className="text-[20px] font-semibold">Visit the showroom</h2>
                <p className="mt-1.5 text-[16px] leading-relaxed text-ink-2">
                  Level {s.unit.level}, Block {s.unit.block}, Shop {s.unit.shop}
                  <br />
                  {s.mall}, {s.street}
                </p>
              </div>
            </div>
            <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-ink px-6 text-[15px] font-semibold transition-colors hover:bg-ink hover:text-white">
              Directions <ArrowUpRight className="size-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
