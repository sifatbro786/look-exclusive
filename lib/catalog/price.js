// Display price for one variant, shared by the product page and the JSON-LD.
//
// Presentation only. The server decides every amount at checkout (Phase 3).
// A flash price applies to the whole product, same rule as the listing cards.

import { discountPercent } from "@/lib/format";

export function displayPrice(product, variant) {
  const list = Number(variant?.price) || 0;
  const flash = product.flashSale;
  const price = flash ? Math.min(list, flash.price) : list;
  const compareAt = flash ? Math.max(list, variant?.compareAtPrice ?? 0) : (variant?.compareAtPrice ?? null);
  return { price, compareAt: compareAt > price ? compareAt : null, discount: discountPercent(price, compareAt), flash: Boolean(flash) };
}
