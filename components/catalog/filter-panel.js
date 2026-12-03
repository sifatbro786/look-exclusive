import Link from "next/link";
import { Check } from "lucide-react";
import FrameShapeIcon from "@/components/ui/frame-shape-icon";
import { formatTaka } from "@/lib/format";
import { activeCount, hrefFor, queryPairs, toggleHref } from "@/lib/catalog/query";

const BRAND_VISIBLE = 8;

function Group({ title, children }) {
  return (
    <details open className="group border-b border-line py-5 first:pt-0 last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
        {title}
        <span className="relative size-3 text-muted" aria-hidden>
          <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
          <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-opacity group-open:opacity-0" />
        </span>
      </summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}

/** One filter value. A plain link to the toggled URL, so it works without JS. */
function Option({ href, on, label, count }) {
  return (
    <Link href={href} scroll={false} className="group/opt flex items-center gap-3 py-1.5 text-[15.5px]">
      <span
        className={`grid size-[18px] shrink-0 place-items-center rounded-[5px] border transition-colors ${
          on ? "border-forest bg-forest text-ivory" : "border-ink/25 group-hover/opt:border-ink"
        }`}
      >
        {on && <Check className="size-3" strokeWidth={3} />}
      </span>
      <span className={`flex-1 ${on ? "font-medium" : ""}`}>
        {label}
        {on && <span className="sr-only"> (selected)</span>}
      </span>
      <span className="text-[13.5px] tabular-nums text-muted">{count}</span>
    </Link>
  );
}

/**
 * Faceted filter sidebar. Server component: every control is a link or a GET
 * form, so filtering works before hydration and the URL is always the state.
 * `hide` lists facets the page has already fixed (e.g. brand on a brand page).
 */
export default function FilterPanel({ basePath, query, facets, hide = [] }) {
  const show = (key) => !hide.includes(key) && facets[key]?.length > 0;
  const total = activeCount(query, hide);
  const opt = (key, o) => (
    <Option key={o.slug} href={toggleHref(basePath, query, key, o.slug)} on={query[key].includes(o.slug)} label={o.name} count={o.count} />
  );

  const brands = facets.brand ?? [];
  const lead = brands.filter((b, i) => i < BRAND_VISIBLE || query.brand.includes(b.slug));
  const rest = brands.filter((b) => !lead.includes(b));

  return (
    <div>
      {total > 0 && (
        <div className="mb-4 flex items-center justify-between rounded-xl bg-surface px-4 py-3 text-[15px]">
          <span className="font-medium">{total} filter{total > 1 ? "s" : ""} on</span>
          <Link
            href={hrefFor(basePath, { ...query, category: [], brand: [], shape: [], gender: [], lens: [], warranty: [], min: null, max: null, tag: null })}
            scroll={false}
            className="text-brand underline underline-offset-4 hover:text-ink"
          >
            Clear all
          </Link>
        </div>
      )}

      {show("category") && <Group title="Category">{facets.category.map((o) => opt("category", o))}</Group>}

      {show("shape") && (
        <Group title="Frame shape">
          <ul className="grid grid-cols-2 gap-2">
            {facets.shape.map((o) => {
              const on = query.shape.includes(o.slug);
              return (
                <li key={o.slug}>
                  <Link
                    href={toggleHref(basePath, query, "shape", o.slug)}
                    scroll={false}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 pb-2.5 pt-3.5 text-[14px] transition-colors ${
                      on ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink"
                    }`}
                  >
                    <FrameShapeIcon shape={o.slug} className="h-6 w-auto" />
                    <span>
                      {o.name}
                      {on && <span className="sr-only"> (selected)</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Group>
      )}

      {show("gender") && (
        <Group title="For">
          <ul className="flex gap-2">
            {facets.gender.map((o) => {
              const on = query.gender.includes(o.slug);
              return (
                <li key={o.slug}>
                  <Link
                    href={toggleHref(basePath, query, "gender", o.slug)}
                    scroll={false}
                    className={`block rounded-full border px-5 py-2 text-[15px] transition-colors ${
                      on ? "border-forest bg-forest text-ivory" : "border-line bg-white hover:border-ink"
                    }`}
                  >
                    {o.name}
                    {on && <span className="sr-only"> (selected)</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </Group>
      )}

      {show("lens") && <Group title="Lens">{facets.lens.map((o) => opt("lens", o))}</Group>}
      {show("warranty") && <Group title="Warranty">{facets.warranty.map((o) => opt("warranty", o))}</Group>}

      {show("brand") && (
        <Group title="Brand">
          {lead.map((o) => opt("brand", o))}
          {rest.length > 0 && (
            <details className="mt-1">
              <summary className="cursor-pointer list-none py-1.5 text-[15px] text-brand underline underline-offset-4 [&::-webkit-details-marker]:hidden">
                Show {rest.length} more
              </summary>
              {rest.map((o) => opt("brand", o))}
            </details>
          )}
        </Group>
      )}

      {facets.price && facets.price.max > facets.price.min && (
        <Group title="Price">
          <form action={basePath} method="get" className="space-y-3">
            {queryPairs(query, { skip: ["min", "max", "page"] }).map(([k, v]) => (
              <input key={k} type="hidden" name={k} value={v} />
            ))}
            <div className="flex items-center gap-2">
              <input
                name="min"
                type="number"
                inputMode="numeric"
                min={0}
                aria-label="Minimum price"
                placeholder={String(facets.price.min)}
                defaultValue={query.min ?? ""}
                className="w-full min-w-0 rounded-xl border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-ink"
              />
              <span className="text-muted">to</span>
              <input
                name="max"
                type="number"
                inputMode="numeric"
                min={0}
                aria-label="Maximum price"
                placeholder={String(facets.price.max)}
                defaultValue={query.max ?? ""}
                className="w-full min-w-0 rounded-xl border border-line bg-white px-3 py-2.5 text-[15px] outline-none focus:border-ink"
              />
            </div>
            <p className="text-[13.5px] text-muted">
              {formatTaka(facets.price.min)} to {formatTaka(facets.price.max)}
            </p>
            <button type="submit" className="w-full rounded-full bg-ink py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-brand">
              Apply price
            </button>
          </form>
        </Group>
      )}
    </div>
  );
}
