"use client";

import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";

/**
 * Native select so phones get their own picker. Each option's value is the
 * finished URL (built on the server with hrefFor), so the URL stays the single
 * source of truth and this component holds no state.
 */
export default function SortSelect({ options, value }) {
  const router = useRouter();
  return (
    <label className="relative flex items-center gap-2 text-[15px]">
      <span className="hidden text-muted sm:inline">Sort by</span>
      <select
        value={value}
        onChange={(e) => router.push(e.target.value, { scroll: false })}
        className="appearance-none rounded-full border border-line bg-white py-2.5 pl-4 pr-10 text-[15px] font-medium outline-none transition-colors hover:border-ink focus-visible:border-ink"
      >
        {options.map((o) => (
          <option key={o.key} value={o.href}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 size-4" strokeWidth={2} />
    </label>
  );
}
