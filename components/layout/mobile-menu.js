"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);

  // Lock page scroll and allow Escape while the sheet is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-10 place-items-center text-paper lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Menu className="size-5" strokeWidth={1.75} />
      </button>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 flex flex-col bg-ink text-paper transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-3">
          <span className="chart-label pl-2 text-paper/50">Menu</span>
          <button type="button" onClick={close} className="grid size-10 place-items-center" aria-label="Close menu">
            <X className="size-5" strokeWidth={1.75} />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pt-4">
          <ol className="border-t border-paper/15">
            {items.map((item, i) => (
              <li key={item.href} className="border-b border-paper/15">
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex items-baseline gap-4 py-4"
                  tabIndex={open ? 0 : -1}
                >
                  <span className="font-mono text-xs text-mint">{String(i + 1).padStart(2, "0")}</span>
                  <span className="display text-[2rem] leading-none">{item.label}</span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex gap-6 text-sm text-paper/70">
            <Link href="/account" onClick={close} tabIndex={open ? 0 : -1}>Account</Link>
            <Link href="/wishlist" onClick={close} tabIndex={open ? 0 : -1}>Wishlist</Link>
            <Link href="/track-order" onClick={close} tabIndex={open ? 0 : -1}>Track order</Link>
          </div>
        </nav>

        <div className="grid grid-cols-2 border-t border-paper/15">
          <a href={siteConfig.contact.phoneHref} className="flex items-center justify-center gap-2 py-4 text-sm" tabIndex={open ? 0 : -1}>
            <Phone className="size-4" strokeWidth={1.75} /> Call us
          </a>
          <a
            href={siteConfig.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-l border-paper/15 bg-mint py-4 text-sm font-medium text-ink"
            tabIndex={open ? 0 : -1}
          >
            <MessageCircle className="size-4" strokeWidth={1.75} /> WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
