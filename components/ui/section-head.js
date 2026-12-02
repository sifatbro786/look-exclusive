import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Left aligned section heading: a numbered chart label, a wide display title,
 * and an optional link on the right. Numbering gives the homepage the rhythm of
 * a printed catalogue rather than a stack of centred blocks.
 */
export default function SectionHead({ index, label, title, intro, href, linkLabel = "See all", tone = "light" }) {
  const dark = tone === "dark";
  return (
    <div className="mb-8 grid gap-5 sm:mb-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className={`chart-label mb-4 flex items-center gap-3 ${dark ? "text-paper/55" : "text-muted"}`}>
          {index && <span className={dark ? "text-mint" : "text-ink"}>{index}</span>}
          <span className={`h-px w-8 ${dark ? "bg-paper/30" : "bg-ink/30"}`} />
          {label}
        </p>
        <h2 className="display text-[clamp(1.9rem,4.4vw,3.4rem)]">{title}</h2>
        {intro && <p className={`mt-4 max-w-xl text-[15px] leading-relaxed ${dark ? "text-paper/70" : "text-ink-2"}`}>{intro}</p>}
      </div>
      {href && (
        <div className="lg:col-span-4 lg:text-right">
          <Link
            href={href}
            className={`group inline-flex items-center gap-2 border-b pb-1 text-sm font-medium ${
              dark ? "border-paper/40 hover:border-mint hover:text-mint" : "border-ink/40 hover:border-ink"
            }`}
          >
            {linkLabel}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
          </Link>
        </div>
      )}
    </div>
  );
}
