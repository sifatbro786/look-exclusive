import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Plain section heading with an optional "View all" link on the right. */
export default function SectionTitle({ title, subtitle, href, linkLabel = "View all", children }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div>
        <h2 className="text-[28px] font-semibold leading-[1.1] sm:text-[40px]">{title}</h2>
        {subtitle && <p className="mt-1.5 text-[16px] text-muted">{subtitle}</p>}
      </div>
      {children}
      {href && (
        <Link href={href} className="group flex items-center gap-0.5 text-[15.5px] font-medium text-ink-2 hover:text-ink">
          {linkLabel}
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}
