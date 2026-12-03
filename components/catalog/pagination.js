import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { hrefFor } from "@/lib/catalog/query";

/** 1 ... 4 5 6 ... 12: first, last and the current neighbourhood. */
function windowOf(current, total) {
  const keep = [...new Set([1, total, current - 1, current, current + 1])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  keep.forEach((n, i) => {
    if (i > 0 && n - keep[i - 1] > 1) out.push("gap-" + n);
    out.push(n);
  });
  return out;
}

const base = "grid size-11 place-items-center rounded-full text-[15.5px] font-medium transition-colors";

export default function Pagination({ basePath, query, currentPage, totalPages }) {
  if (totalPages <= 1) return null;
  const link = (n) => hrefFor(basePath, query, { page: n });

  return (
    <nav aria-label="Pages" className="mt-16 flex items-center justify-center gap-1.5">
      {currentPage > 1 ? (
        <Link href={link(currentPage - 1)} rel="prev" aria-label="Previous page" className={`${base} border border-line hover:border-ink`}>
          <ChevronLeft className="size-5" strokeWidth={1.75} />
        </Link>
      ) : (
        <span className={`${base} border border-line opacity-40`} aria-hidden>
          <ChevronLeft className="size-5" strokeWidth={1.75} />
        </span>
      )}

      {windowOf(currentPage, totalPages).map((n) =>
        typeof n === "string" ? (
          <span key={n} className="px-1 text-muted" aria-hidden>
            …
          </span>
        ) : n === currentPage ? (
          <span key={n} aria-current="page" className={`${base} bg-ink text-white`}>
            {n}
          </span>
        ) : (
          <Link key={n} href={link(n)} aria-label={`Page ${n}`} className={`${base} hover:bg-surface`}>
            {n}
          </Link>
        ),
      )}

      {currentPage < totalPages ? (
        <Link href={link(currentPage + 1)} rel="next" aria-label="Next page" className={`${base} border border-line hover:border-ink`}>
          <ChevronRight className="size-5" strokeWidth={1.75} />
        </Link>
      ) : (
        <span className={`${base} border border-line opacity-40`} aria-hidden>
          <ChevronRight className="size-5" strokeWidth={1.75} />
        </span>
      )}
    </nav>
  );
}
