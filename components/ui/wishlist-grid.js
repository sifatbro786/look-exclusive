"use client";

import Link from "next/link";
import { useWishlist } from "@/lib/store/wishlist-store";
import { useHydrated } from "@/lib/use-hydrated";
import ProductGrid from "@/components/ui/product-grid";

/** `catalogue` is every product card, passed from the server; the saved ids live in the browser. */
export default function WishlistGrid({ catalogue }) {
  const hydrated = useHydrated();
  const { ids } = useWishlist();
  if (!hydrated) return <div className="h-72 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />;
  const byId = new Map(catalogue.map((p) => [p.id, p]));
  const saved = ids.map((id) => byId.get(id)).filter(Boolean);
  if (!saved.length) {
    return (
      <div className="rounded-[var(--radius-panel)] bg-surface px-6 py-20 text-center">
        <p className="text-[22px] font-semibold">Nothing saved yet</p>
        <p className="mt-1.5 text-muted">Tap the heart on any product to keep it here.</p>
        <Link href="/shop" className="mt-6 inline-flex h-12 items-center rounded-full bg-forest px-8 text-[15.5px] font-semibold text-ivory">
          Browse the shop
        </Link>
      </div>
    );
  }
  return <ProductGrid products={saved} rail={false} />;
}
