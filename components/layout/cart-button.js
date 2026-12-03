"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/store/cart-store";
import { cartUi } from "@/lib/store/cart-ui";
import CartDrawer from "@/components/cart/cart-drawer";

export default function CartButton() {
  const { count } = useCart();

  return (
    <>
    {/* A button, not a link: it opens the drawer. /cart stays reachable from inside it. */}
    <button
      type="button"
      onClick={cartUi.open}
      className="relative grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface"
      aria-label={count ? `Cart, ${count} items` : "Cart"}
    >
      <ShoppingBag className="size-[19px]" strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 grid min-w-[18px] place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold leading-[18px] text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </button>
    <CartDrawer />
    </>
  );
}
