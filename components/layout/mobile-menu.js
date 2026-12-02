"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Menu, X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

// True only on the client, without a setState in an effect. Lets the drawer
// render into document.body after hydration.
const noop = () => () => {};
const useIsClient = () => useSyncExternalStore(noop, () => true, () => false);

export default function MobileMenu({ items }) {
  const [open, setOpen] = useState(false);
  const isClient = useIsClient();

  // Lock page scroll and allow Escape while the drawer is open.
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
  const tab = open ? 0 : -1;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid size-10 place-items-center rounded-full hover:bg-surface lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
      >
        <Menu className="size-5" strokeWidth={1.75} />
      </button>

      {/*
        Portalled to <body> on purpose. The header uses backdrop-filter, and a
        backdrop-filter ancestor becomes the containing block for position:fixed
        children, which squeezed this drawer into the 64px header (menu not
        visible, nav scrolling inside a 24px box).
      */}
      {isClient &&
        createPortal(
          <>
            <div
              onClick={close}
              aria-hidden="true"
              className={`fixed inset-0 z-50 bg-ink/40 transition-opacity duration-300 lg:hidden ${
                open ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            />
      
            <div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              inert={!open ? true : undefined}
              className={`fixed inset-y-0 left-0 z-50 flex w-[86%] max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ease-[var(--ease-out-soft)] lg:hidden ${
                open ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex h-16 items-center justify-between border-b border-line px-4">
                <span className="text-[15px] font-semibold">Menu</span>
                <button type="button" onClick={close} className="grid size-10 place-items-center rounded-full hover:bg-surface" aria-label="Close menu" tabIndex={tab}>
                  <X className="size-5" strokeWidth={1.75} />
                </button>
              </div>
      
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-2 py-3">
                <ul>
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={close}
                        tabIndex={tab}
                        className="flex items-center justify-between rounded-xl px-3 py-3.5 text-[16px] font-medium hover:bg-surface"
                      >
                        {item.label}
                        <ChevronRight className="size-4 text-muted" strokeWidth={1.75} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="mt-3 border-t border-line px-3 pt-4 text-[14.5px] text-ink-2">
                  {[
                    ["/account", "My account"],
                    ["/wishlist", "Wishlist"],
                    ["/track-order", "Track your order"],
                  ].map(([href, label]) => (
                    <li key={href}>
                      <Link href={href} onClick={close} tabIndex={tab} className="block py-2.5 hover:text-ink">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
      
              <div className="grid grid-cols-2 gap-2 border-t border-line p-4">
                <a href={siteConfig.contact.phoneHref} tabIndex={tab} className="flex items-center justify-center gap-2 rounded-full border border-line py-3 text-sm font-medium">
                  <Phone className="size-4" strokeWidth={1.75} /> Call
                </a>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={tab}
                  className="flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-medium text-white"
                >
                  <MessageCircle className="size-4" strokeWidth={1.75} /> WhatsApp
                </a>
              </div>
            </div>
          </>,
          document.body,
        )}
    </>
  );
}
