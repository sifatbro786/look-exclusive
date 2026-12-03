import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";
import { mainNav, helpNav, legalNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

const PAYMENTS = ["Cash on delivery", "bKash", "Nagad", "Rocket", "Visa", "Mastercard"];

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mb-4 text-[15px] font-semibold text-white">{title}</h2>
      <ul className="space-y-2.5 text-[15px] text-white/65">{children}</ul>
    </div>
  );
}

export default function SiteFooter() {
  const { contact, showroom } = siteConfig;

  return (
    <footer className="mt-32 bg-forest text-white">
      <div className="mx-auto max-w-[1520px] px-4 pb-8 pt-20 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image src="/images/brand/logo-on-dark.png" alt={siteConfig.name} width={720} height={353} className="h-14 w-auto" />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-white/60">
              Sunglasses, power glasses, phones and accessories. Visit our showroom at {showroom.mall} or order online.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <Column title="Shop">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </Column>
            <Column title="Help">
              {helpNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </Column>
            <Column title="Contact">
              <li>
                <a href={contact.phoneHref} className="flex items-center gap-2 hover:text-white">
                  <Phone className="size-4 shrink-0" strokeWidth={1.75} /> {contact.phone}
                </a>
              </li>
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white">
                  <MessageCircle className="size-4 shrink-0" strokeWidth={1.75} /> {contact.whatsapp}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2 break-all hover:text-white">
                  <Mail className="size-4 shrink-0" strokeWidth={1.75} /> {contact.email}
                </a>
              </li>
              <li className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                <span>
                  Level {showroom.unit.level}, Block {showroom.unit.block}, Shop {showroom.unit.shop}, {showroom.mall}
                </span>
              </li>
            </Column>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-2" aria-label="Payment methods">
            {PAYMENTS.map((p) => (
              <li key={p} className="rounded-md bg-white/10 px-2.5 py-1 text-[12px] text-white/80">
                {p}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-5 text-[13px] text-white/50">
            <p>© {siteConfig.legalName}</p>
            {legalNav.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
