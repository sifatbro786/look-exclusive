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
      className={`items-center justify-center rounded-full text-ink transition-colors ${labelled ? "inline-flex h-12 shrink-0 gap-2 border border-ink/20 bg-white px-6 hover:border-ink" : "grid size-9 bg-white/95 shadow-[0_1px_2px_rgba(0,0,0,0.08)] hover:bg-white"} ${className}`}
    >
      <Heart className={`size-[17px] ${on ? "fill-sale text-sale" : ""}`} strokeWidth={1.75} />
      {labelled && <span className="text-[14.5px] font-medium">{on ? "Saved" : "Save"}</span>}
    </button>
  );
}
