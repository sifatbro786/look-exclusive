import { Phone, MessageCircle, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Contact",
  description: `Call, message or visit ${siteConfig.name} at ${siteConfig.showroom.mall}, Dhaka.`,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const c = siteConfig.contact;
  const s = siteConfig.showroom;
  const rows = [
    [Phone, "Call", c.phone, c.phoneHref],
    [MessageCircle, "WhatsApp", c.whatsapp, c.whatsappHref],
    [Mail, "Email", c.email, `mailto:${c.email}`],
    [MessageCircle, "Messenger", "Message our page", c.messengerHref],
  ];
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <h1 className="text-[32px] font-semibold leading-tight sm:text-[48px]">Contact us</h1>
      <p className="mt-3 max-w-2xl text-[18px] text-ink-2">The quickest way is a call or WhatsApp. We reply during shop hours.</p>
      <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ul className="divide-y divide-line border-y border-line">
          {rows.map(([Icon, label, value, href]) => (
            <li key={label}>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="flex items-center gap-4 py-5 hover:text-brand">
                <Icon className="size-6 shrink-0 text-brand" strokeWidth={1.6} />
                <span>
                  <span className="block text-[13.5px] text-muted">{label}</span>
                  <span className="block text-[18px] font-medium">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="rounded-[var(--radius-panel)] bg-surface p-7 sm:p-9">
          <h2 className="text-[22px] font-semibold">Visit the showroom</h2>
          <p className="mt-4 flex gap-3 text-[16.5px] leading-relaxed text-ink-2">
            <MapPin className="mt-1 size-5 shrink-0 text-brand" strokeWidth={1.6} />
            <span>
              {s.mall}, Level {s.unit.level}, Block {s.unit.block}, Shop {s.unit.shop}
              <br />
              {s.street}
            </span>
          </p>
          <p className="mt-3 flex gap-3 text-[16.5px] text-ink-2">
            <Clock className="mt-1 size-5 shrink-0 text-brand" strokeWidth={1.6} />
            {s.hours}
          </p>
          <a href={s.mapsHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-12 items-center rounded-full bg-forest px-7 text-[15.5px] font-semibold text-ivory">
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
