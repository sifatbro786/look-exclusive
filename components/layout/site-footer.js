import Link from "next/link";
import Image from "next/image";
import { mainNav, helpNav, legalNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";

const PAYMENTS = ["Cash on delivery", "bKash", "Nagad", "Rocket", "Visa", "Mastercard"];

function Column({ title, children }) {
  return (
    <div>
      <h2 className="chart-label mb-4 text-paper/45">{title}</h2>
      <ul className="space-y-2.5 text-[14px] text-paper/80">{children}</ul>
    </div>
  );
}

export default function SiteFooter() {
  const { contact, showroom } = siteConfig;

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Image
              src="/images/brand/logo-on-dark.png"
              alt={siteConfig.name}
              width={720}
              height={353}
              className="h-16 w-auto"
            />
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-paper/65">
              Frames, shades and phones from one counter at {showroom.mall}. Order here and pay when it reaches you.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8">
            <Column title="Shop">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-mint">{l.label}</Link>
                </li>
              ))}
            </Column>
            <Column title="Help">
              {helpNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-mint">{l.label}</Link>
                </li>
              ))}
            </Column>
            <Column title="Talk to us">
              <li>
                <a href={contact.phoneHref} className="hover:text-mint">{contact.phone}</a>
              </li>
              <li>
                <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-mint">
                  WhatsApp {contact.whatsapp}
                </a>
              </li>
              <li>
                <a href={contact.messengerHref} target="_blank" rel="noopener noreferrer" className="hover:text-mint">Messenger</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="break-all hover:text-mint">{contact.email}</a>
              </li>
            </Column>
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-paper/15 pt-6 lg:grid-cols-12 lg:items-start">
          <address className="not-italic text-[13px] leading-relaxed text-paper/60 lg:col-span-5">
            Level {showroom.unit.level}, Block {showroom.unit.block}, Shop {showroom.unit.shop}
            <br />
            {showroom.mall}, {showroom.street}
          </address>
          <ul className="flex flex-wrap gap-2 lg:col-span-7 lg:justify-end" aria-label="Payment methods">
            {PAYMENTS.map((p) => (
              <li key={p} className="border border-paper/20 px-2.5 py-1 font-mono text-[11px] text-paper/70">
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-[12px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {siteConfig.legalName}. All rights reserved.</p>
          <ul className="flex gap-5">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-paper">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
