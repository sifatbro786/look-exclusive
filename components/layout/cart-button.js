"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";

export default function CartButton() {
  const { count } = useCart();

  return (
    <Link
      href="/cart"
      className="relative grid size-10 place-items-center text-paper/85 transition-colors hover:text-mint"
      aria-label={count ? `Cart, ${count} items` : "Cart"}
    >
      <ShoppingBag className="size-[19px]" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute right-0.5 top-1 grid min-w-[18px] place-items-center rounded-full bg-mint px-1 font-mono text-[10px] font-medium leading-[18px] text-ink">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}
