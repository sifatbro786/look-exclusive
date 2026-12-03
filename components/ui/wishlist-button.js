"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/store/wishlist-store";

export default function WishlistButton({ id, name, className = "", labelled = false }) {
  const { has, toggle } = useWishlist();
  const on = has(id);
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      aria-pressed={on}
      aria-label={on ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={`grid place-items-center rounded-full bg-white/95 text-ink shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-colors hover:bg-white ${labelled ? "h-12 gap-2 px-5" : "size-9"} ${className}`}
    >
      <Heart className={`size-[17px] ${on ? "fill-sale text-sale" : ""}`} strokeWidth={1.75} />
      {labelled && <span className="text-[14.5px] font-medium">{on ? "Saved" : "Save"}</span>}
    </button>
  );
}
