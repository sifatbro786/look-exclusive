"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const INTERVAL = 5500;

function ImageSlide({ banner, first, mobileArt }) {
  return (
    <Link href={banner.href} className="relative block h-full w-full">
      {/* Phones get the square mobile banner when every slide has one. */}
      {mobileArt && (
        <Image
          src={banner.mobileImage.url}
          alt={banner.alt}
          fill
          preload={first}
          sizes="100vw"
          className="object-cover sm:hidden"
        />
      )}
      <Image
        src={banner.image.url}
        alt={banner.alt}
        fill
        preload={first && !mobileArt}
        sizes="(min-width:1520px) 1440px, 100vw"
        className={`object-cover ${mobileArt ? "hidden sm:block" : ""}`}
      />
    </Link>
  );
}

// Headline + photo rendered by the site, for banners the client builds in the
// admin without a designer.
function SplitSlide({ banner, first }) {
  return (
    <Link href={banner.href} className="group grid h-full w-full grid-cols-[1.15fr_1fr] sm:grid-cols-2" style={{ backgroundColor: banner.tone }}>
      <div className="flex flex-col justify-center px-5 sm:px-12 lg:px-16">
        {banner.kicker && <p className="text-[11px] font-medium text-ink-2 sm:text-[13px]">{banner.kicker}</p>}
        <h2 className="mt-1 text-[clamp(1.05rem,3.6vw,3rem)] font-semibold leading-[1.08] sm:mt-2">{banner.title}</h2>
        {banner.subtitle && <p className="mt-3 hidden text-[16px] text-ink-2 sm:block lg:text-base">{banner.subtitle}</p>}
        <span className="mt-3 inline-flex w-fit items-center rounded-full bg-ink px-3.5 py-1.5 text-[12px] font-medium text-white transition-colors group-hover:bg-brand sm:mt-6 sm:px-5 sm:py-2.5 sm:text-[15px]">
          {banner.cta}
        </span>
      </div>
      <div className="relative h-full">
        <Image
          src={banner.image.url}
          alt={banner.alt}
          fill
          preload={first}
          sizes="(min-width:640px) 50vw, 45vw"
          className="object-cover"
        />
      </div>
    </Link>
  );
}

/**
 * Homepage banner slider. Native scroll snap, so swipe works on phones without
 * a carousel library. Autoplay pauses on hover, keyboard focus, a hidden tab,
 * and for people who ask for reduced motion.
 */
export default function HeroSlider({ banners }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = banners.length;

  const go = useCallback(
    (i) => {
      const el = track.current;
      if (!el) return;
      const next = (i + count) % count;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    },
    [count],
  );

  // The scroll position is the source of truth, so swipes and buttons agree.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (count < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") go(index + 1);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [count, paused, index, go]);

  if (!count) return null;

  // Slides must share one height. Desktop banners are 8:3 (1920 x 720). On
  // phones an 8:3 banner is short, so if every image banner also has a square
  // mobile version (1080 x 1080) the slider switches to 1:1 below sm.
  const mobileArt = banners.every((b) => b.type !== "image" || b.mobileImage?.url);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Offers"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={track}
        className={`no-scrollbar flex ${mobileArt ? "aspect-square sm:aspect-[8/3]" : "aspect-[8/3]"} snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-[var(--radius-card)] bg-surface sm:rounded-[var(--radius-panel)]`}
      >
        {banners.map((b, i) => (
          <div
            key={b.id}
            className="relative h-full w-full shrink-0 snap-start"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            inert={i !== index ? true : undefined}
          >
            {b.type === "split" ? <SplitSlide banner={b} first={i === 0} /> : <ImageSlide banner={b} first={i === 0} mobileArt={mobileArt} />}
          </div>
        ))}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous banner"
            className="absolute left-4 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white md:grid"
          >
            <ChevronLeft className="size-5" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next banner"
            className="absolute right-4 top-1/2 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow-sm transition hover:bg-white md:grid"
          >
            <ChevronRight className="size-5" strokeWidth={1.75} />
          </button>
          <div className="mt-3 flex justify-center gap-1.5">
            {banners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show banner ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-ink" : "w-1.5 bg-ink/20 hover:bg-ink/40"}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
