import { Suspense } from "react";
import { getProducts } from "@/lib/data/catalog";
import WishlistGrid from "@/components/ui/wishlist-grid";

export const metadata = { title: "Wishlist", robots: { index: false, follow: false } };

async function Saved() {
  // Whole catalogue as cards (a few dozen). Switch to GET /api/products?ids= in Phase 3.
  const { products } = await getProducts({ perPage: 200 });
  return <WishlistGrid catalogue={products} />;
}

export default function Wishlist() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <h1 className="mb-8 text-[32px] font-semibold leading-tight sm:text-[44px]">Your wishlist</h1>
      <Suspense fallback={<div className="h-72 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />}>
        <Saved />
      </Suspense>
    </div>
  );
}
