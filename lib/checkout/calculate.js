// PREVIEW ONLY. Stand-in for POST /api/checkout/calculate.
//
// The rule of this codebase is that money is decided on the server. Until the
// backend exists (Phase 3) the UI needs numbers to show, so they come from this
// one async function, shaped like the future response. Phase 3 deletes this
// file and the callers switch to fetch("/api/checkout/calculate") without any
// component changing. Never copy these rules anywhere else.

import { siteConfig } from "@/lib/site-config";

export async function calculateCheckout(items, { district } = {}) {
  const p = siteConfig.policies;
  const subtotal = items.reduce((n, i) => n + i.qty * (i.unitPrice ?? 0), 0);
  const inside = district === "Dhaka";
  const known = Boolean(district);
  let shipping = known ? (inside ? p.insideDhakaDelivery : p.outsideDhakaDelivery) : 0;
  const freeShipping = known && subtotal >= p.freeDeliveryAbove;
  if (freeShipping) shipping = 0;
  return {
    subtotal,
    shipping,
    shippingKnown: known,
    freeShipping,
    discount: 0,
    total: subtotal + shipping,
  };
}
