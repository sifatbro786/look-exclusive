"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";

export default function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      className="relative grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
      aria-label={count ? `Cart, ${count} items` : "Cart"}
    >
      <ShoppingBag className="size-[19px]" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold leading-[18px] text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
