"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { cartUi, useCartDrawerOpen } from "@/lib/store/cart-ui";
import { useHydrated } from "@/lib/use-hydrated";
import { formatTaka } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";
import CartLine from "./cart-lines";

/**
 * Slide-in basket. Rendered through a portal: the header uses backdrop-blur,
 * which makes a fixed child position against the header instead of the screen.
 */
export default function CartDrawer() {
  const open = useCartDrawerOpen();
  const hydrated = useHydrated();
  const { items, count, subtotal, setQty, remove } = useCart();
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && cartUi.close();
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!hydrated || !open) return null;
  const free = siteConfig.policies.freeDeliveryAbove;

  return createPortal(
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-ink/45" onClick={cartUi.close} aria-hidden />
      <aside
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-paper shadow-2xl outline-none"
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-line px-5">
          <h2 className="text-[20px] font-semibold">Your cart{count ? ` (${count})` : ""}</h2>
          <button type="button" onClick={cartUi.close} aria-label="Close cart" className="grid size-10 place-items-center rounded-full hover:bg-surface">
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="grid flex-1 place-items-center px-8 text-center">
            <div>
              <ShoppingBag className="mx-auto size-10 text-muted" strokeWidth={1.4} />
              <p className="mt-4 text-[17px] font-medium">Your cart is empty</p>
              <Link href="/shop" onClick={cartUi.close} className="mt-5 inline-flex h-11 items-center rounded-full bg-forest px-6 text-[15px] font-semibold text-ivory">
                Start shopping
              </Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {items.map((item) => (
                <CartLine key={item.key} item={item} compact onQty={setQty} onRemove={remove} onNavigate={cartUi.close} />
              ))}
            </ul>
            <div className="shrink-0 border-t border-line bg-paper px-5 pb-5 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-[15px] text-ink-2">Subtotal</span>
                <span className="text-[20px] font-semibold tabular-nums">{formatTaka(subtotal)}</span>
              </div>
              <p className="mt-1 text-[13px] text-muted">
                {subtotal >= free ? "Delivery is free on this order." : `Free delivery above ${formatTaka(free)}. Delivery is added at checkout.`}
              </p>
              <Link href="/checkout" onClick={cartUi.close} className="mt-4 flex h-12 items-center justify-center rounded-full bg-forest text-[15.5px] font-semibold text-ivory">
                Checkout
              </Link>
              <Link href="/cart" onClick={cartUi.close} className="mt-2 flex h-11 items-center justify-center rounded-full text-[14.5px] font-medium text-ink-2 hover:text-ink">
                View full cart
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>,
    document.body,
  );
}
