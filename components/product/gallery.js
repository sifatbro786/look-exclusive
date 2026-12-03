"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AccessoryArt from "@/components/ui/accessory-art";

/**
 * Product photos for the selected colour. Native scroll snap, so swiping works
 * on phones without a library. The parent remounts this (key = colour) when
 * the colour changes, which resets it to the first photo.
 *
 * Thumbnails use a border, not a ring: they sit in an overflow-x row and a ring
 * would be clipped at the top and bottom edges.
 */
export default function Gallery({ images, name, art }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const count = images.length;

  if (!count) {
    // Accessories have no photo yet: a drawn placeholder, never a stock photo.
    return (
      <div className="grid aspect-[4/3] place-items-center rounded-[var(--radius-panel)] bg-surface text-ink/55">
        <AccessoryArt art={art} className="size-1/2" />
      </div>
    );
  }

  const go = (i) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: ((i + count) % count) * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div className="relative">
        <div
          ref={track}
          onScroll={(e) => setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
          className="no-scrollbar flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[var(--radius-panel)] bg-surface"
        >
          {images.map((img, i) => (
            <div key={img.url} className="relative h-full w-full shrink-0 snap-start" aria-hidden={i !== index} role="group" aria-label={`Photo ${i + 1} of ${count}`}>
              <Image
                src={img.url}
                alt={img.alt ?? name}
                fill
                preload={i === 0}
                sizes="(min-width:1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white md:grid"
            >
              <ChevronLeft className="size-5" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white md:grid"
            >
              <ChevronRight className="size-5" strokeWidth={1.75} />
            </button>
            <p className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[13px] font-medium tabular-nums">
              {index + 1} / {count}
            </p>
          </>
        )}
      </div>

      {count > 1 && (
        <ul className="no-scrollbar mt-3 flex gap-3 overflow-x-auto overflow-y-hidden">
          {images.map((img, i) => (
            <li key={img.url} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index}
                className={`relative block h-[66px] w-[88px] overflow-hidden rounded-xl border-2 bg-surface transition-colors ${
                  i === index ? "border-forest" : "border-transparent hover:border-ink/30"
                }`}
              >
                <Image src={img.url} alt="" fill sizes="88px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
