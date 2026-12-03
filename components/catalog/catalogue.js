import Link from "next/link";
import { ChevronRight, Search, X } from "lucide-react";
import ProductGrid from "@/components/ui/product-grid";
import FilterShell from "./filter-shell";
import FilterPanel from "./filter-panel";
import SortSelect from "./sort-select";
import Pagination from "./pagination";
import { getCategories, getFacets, getProducts } from "@/lib/data/catalog";
import { LIST_KEYS, SORTS, TAGS, activeCount, hrefFor, parseQuery, toggleHref } from "@/lib/catalog/query";
import { formatTaka } from "@/lib/format";

const PER_PAGE = 12;

function SearchForm({ query }) {
  return (
    <form action="/search" role="search" className="mt-7 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 pl-5 ring-1 ring-line focus-within:ring-ink">
      <Search className="size-5 shrink-0 text-muted" strokeWidth={1.75} />
      <input
        name="q"
        type="search"
        defaultValue={query.q}
        maxLength={60}
        placeholder="Search frames, brands, phones"
        aria-label="Search"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent py-2.5 text-[16px] outline-none placeholder:text-muted"
      />
      <button type="submit" className="rounded-full bg-ink px-6 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-brand">
        Search
      </button>
    </form>
  );
}

/**
 * Shared listing for /shop, /shop/[category], /brand/[slug], /offers, /search.
 *
 * `fixed` is the scope the route itself decides (a category, a brand, on-sale).
 * It is merged over whatever the URL says and never written into the URL, so a
 * shopper cannot widen a category page by editing the query string, and the
 * facets for that key are hidden. Everything else comes from searchParams.
 *
 * Must render inside <Suspense>: it awaits searchParams (a request-time API).
 */
export default async function Catalogue({
  basePath,
  searchParams,
  fixed = {},
  title,
  blurb,
  crumbs = [],
  pills = "categories",
  currentCategory,
  searchBox = false,
  requireQuery = false,
}) {
  const parsed = parseQuery(await searchParams);
  const hide = LIST_KEYS.filter((k) => k in fixed);
  // Locked keys are not shopper-controlled, so drop them from the URL state.
  const query = { ...parsed, ...Object.fromEntries(hide.map((k) => [k, []])) };
  const scope = { ...query, ...fixed };

  // /search with no term shows suggestions instead of the whole catalogue.
  if (requireQuery && !query.q) {
    const cats = await getCategories();
    return (
      <div className="mx-auto max-w-[1520px] px-4 pb-4 pt-4 sm:px-8 sm:pt-6 lg:px-10">
        <header className="rounded-[var(--radius-panel)] bg-surface px-6 py-9 sm:px-12 sm:py-14">
          <h1 className="max-w-3xl text-[38px] font-semibold leading-[1.05] sm:text-[56px]">{title}</h1>
          {blurb && <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-2">{blurb}</p>}
          <SearchForm query={query} />
        </header>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {cats.map((c) => (
            <li key={c.slug}>
              <Link href={`/shop/${c.slug}`} className="block rounded-[var(--radius-card)] bg-surface p-6 transition-colors hover:bg-surface-2">
                <p className="text-[20px] font-semibold">{c.shortName ?? c.name}</p>
                <p className="mt-1 text-[15px] text-ink-2">{c.count} products</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const [results, facets, categories] = await Promise.all([
    getProducts({ ...scope, page: query.page, perPage: PER_PAGE }),
    getFacets(scope),
    pills === "categories" ? getCategories() : Promise.resolve([]),
  ]);

  const { products, total, totalPages, currentPage } = results;
  const from = total ? (currentPage - 1) * PER_PAGE + 1 : 0;
  const to = Math.min(currentPage * PER_PAGE, total);
  const active = activeCount(query, hide);

  const sortOptions = SORTS.map((s) => ({ ...s, href: hrefFor(basePath, query, { sort: s.key }) }));
  const sortValue = sortOptions.find((s) => s.key === query.sort)?.href;

  // Removable chips for whatever is currently filtering the list.
  const names = Object.fromEntries(
    LIST_KEYS.flatMap((k) => (facets[k] ?? []).map((o) => [`${k}:${o.slug}`, o.name])),
  );
  const chips = [
    ...LIST_KEYS.filter((k) => !hide.includes(k)).flatMap((k) =>
      query[k].map((v) => ({ key: `${k}:${v}`, label: names[`${k}:${v}`] ?? v, href: toggleHref(basePath, query, k, v) })),
    ),
    ...(query.min != null || query.max != null
      ? [
          {
            key: "price",
            label: `${query.min != null ? formatTaka(query.min) : "Any"} to ${query.max != null ? formatTaka(query.max) : "any"}`,
            href: hrefFor(basePath, query, { min: null, max: null }),
          },
        ]
      : []),
    ...(query.tag ? [{ key: "tag", label: TAGS[query.tag], href: hrefFor(basePath, query, { tag: null }) }] : []),
  ];

  return (
    <div className="mx-auto max-w-[1520px] px-4 pb-4 pt-4 sm:px-8 sm:pt-6 lg:px-10">
      <header className="rounded-[var(--radius-panel)] bg-surface px-6 py-7 sm:px-12 sm:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[14.5px] text-muted">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="size-3.5" strokeWidth={2} />
              {c.href ? (
                <Link href={c.href} className="hover:text-ink">
                  {c.label}
                </Link>
              ) : (
                <span className="text-ink">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="mt-4 max-w-3xl text-[36px] font-semibold leading-[1.05] sm:text-[48px]">{title}</h1>
        {blurb && <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-2">{blurb}</p>}

        {searchBox && <SearchForm query={query} />}

        {pills === "categories" && (
          <ul className="no-scrollbar -mx-1.5 mt-4 flex gap-2 overflow-x-auto overflow-y-hidden px-1.5 py-1.5">
            {[{ slug: null, name: "All", href: "/shop" }, ...categories.map((c) => ({ slug: c.slug, name: c.shortName ?? c.name, href: `/shop/${c.slug}` }))].map((c) => {
              const on = (c.slug ?? null) === (currentCategory ?? null) && (currentCategory != null || basePath === "/shop");
              return (
                <li key={c.href} className="shrink-0">
                  <Link
                    href={c.href}
                    aria-current={on ? "page" : undefined}
                    className={`block rounded-full px-5 py-2.5 text-[15.5px] transition-colors ${
                      on ? "bg-forest text-ivory" : "bg-white text-ink-2 hover:text-ink hover:ring-1 hover:ring-ink"
                    }`}
                  >
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </header>

      <div className="mt-8">
        <FilterShell
          activeCount={active}
          panel={<FilterPanel basePath={basePath} query={query} facets={facets} hide={hide} />}
          toolbar={
            <>
              <p className="text-[15.5px] text-ink-2" aria-live="polite">
                {total ? (
                  <>
                    Showing <span className="font-medium text-ink">{from}–{to}</span> of {total}
                  </>
                ) : (
                  "No products"
                )}
              </p>
              <SortSelect options={sortOptions} value={sortValue} />
            </>
          }
        >
          {chips.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c.key}>
                  <Link
                    href={c.href}
                    scroll={false}
                    aria-label={`Remove filter ${c.label}`}
                    className="group flex items-center gap-1.5 rounded-full bg-mint-200 py-1.5 pl-4 pr-2.5 text-[14.5px] transition-colors hover:bg-mint-100 hover:ring-1 hover:ring-forest"
                  >
                    {c.label}
                    <X className="size-3.5 text-ink-2 group-hover:text-ink" strokeWidth={2.25} />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {products.length ? (
            <div className="mt-8">
              <ProductGrid products={products} rail={false} columns={3} sizes="(min-width:1024px) 30vw, 50vw" />
              <Pagination basePath={basePath} query={query} currentPage={currentPage} totalPages={totalPages} />
            </div>
          ) : (
            <div className="mt-8 rounded-[var(--radius-panel)] bg-surface px-6 py-16 text-center sm:py-24">
              <p className="text-[24px] font-semibold">Nothing matches that</p>
              <p className="mx-auto mt-2 max-w-md text-[16px] text-ink-2">
                {query.q ? `We found no results for “${query.q}”. Check the spelling or try a brand or frame shape.` : "Try removing a filter or widening the price range."}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {active > 0 && (
                  <Link
                    href={hrefFor(basePath, { ...query, category: [], brand: [], shape: [], gender: [], lens: [], warranty: [], min: null, max: null, tag: null })}
                    className="rounded-full bg-ink px-6 py-3 text-[15.5px] font-medium text-white transition-colors hover:bg-brand"
                  >
                    Clear filters
                  </Link>
                )}
                <Link href="/shop" className="rounded-full border border-ink/20 bg-white px-6 py-3 text-[15.5px] font-medium transition-colors hover:border-ink">
                  Browse everything
                </Link>
              </div>
            </div>
          )}
        </FilterShell>
      </div>
    </div>
  );
}
