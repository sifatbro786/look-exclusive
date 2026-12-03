// URL <-> catalogue query. The URL is the single source of truth for filters,
// sort and page (Footpath rule), so every filter control is just a link or a
// GET form that produces one of these URLs.
//
// This file is pure (no server APIs) so server components and the client sort
// control can share it. Everything arriving from the URL is untrusted: values
// are whitelisted against the taxonomy, numbers are clamped, free text is
// trimmed and length-capped. Nothing here is ever used as a regex.

import { brands, categories, frameShapes, lensTypes } from "@/data/seed/taxonomy";

export const SORTS = [
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "discount", label: "Biggest discount" },
];

// Phones and accessories carry no gender, so only these two are offered. A
// "men" filter also matches unisex frames (see data layer).
export const GENDERS = [
  { slug: "men", name: "Men" },
  { slug: "women", name: "Women" },
];

export const WARRANTIES = [
  { slug: "official", name: "Official warranty" },
  { slug: "unofficial", name: "Unofficial" },
];

export const TAGS = { new: "New arrivals", bestseller: "Best sellers" };

export const LIST_KEYS = ["category", "brand", "shape", "gender", "lens", "warranty"];

const ALLOWED = {
  category: new Set(categories.map((c) => c.slug)),
  brand: new Set(brands.map((b) => b.slug)),
  shape: new Set(frameShapes.map((s) => s.slug)),
  gender: new Set(GENDERS.map((g) => g.slug)),
  lens: new Set(Object.keys(lensTypes)),
  warranty: new Set(WARRANTIES.map((w) => w.slug)),
};
const SORT_KEYS = new Set(SORTS.map((s) => s.key));
const MAX_PRICE = 1_000_000;

const first = (v) => (Array.isArray(v) ? v[0] : v);

function parseList(raw, allowed) {
  const out = [];
  for (const part of String(first(raw) ?? "").split(",")) {
    const v = part.trim().toLowerCase();
    if (allowed.has(v) && !out.includes(v)) out.push(v);
  }
  return out.slice(0, 8);
}

function parseInt0(raw, max) {
  const n = Number.parseInt(first(raw), 10);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : null;
}

/** searchParams (object or URLSearchParams-like record) -> clean query. */
export function parseQuery(sp = {}) {
  const query = {};
  for (const key of LIST_KEYS) query[key] = parseList(sp[key], ALLOWED[key]);

  const tag = String(first(sp.tag) ?? "");
  query.tag = tag in TAGS ? tag : null;
  query.q = String(first(sp.q) ?? "").replace(/\s+/g, " ").trim().slice(0, 60);

  let min = parseInt0(sp.min, MAX_PRICE);
  let max = parseInt0(sp.max, MAX_PRICE);
  if (min != null && max != null && min > max) [min, max] = [max, min];
  query.min = min;
  query.max = max;

  const sort = String(first(sp.sort) ?? "");
  query.sort = SORT_KEYS.has(sort) ? sort : "newest";
  query.page = Math.max(1, parseInt0(sp.page, 10_000) ?? 1);
  return query;
}

const enc = (s) => encodeURIComponent(s).replace(/%2C/g, ",");

/** [key, value] pairs in a stable order, defaults omitted. */
export function queryPairs(query, { skip = [] } = {}) {
  const pairs = [];
  const add = (k, v) => !skip.includes(k) && pairs.push([k, String(v)]);
  for (const key of LIST_KEYS) if (query[key]?.length) add(key, query[key].join(","));
  if (query.tag) add("tag", query.tag);
  if (query.q) add("q", query.q);
  if (query.min != null) add("min", query.min);
  if (query.max != null) add("max", query.max);
  if (query.sort && query.sort !== "newest") add("sort", query.sort);
  if (query.page > 1) add("page", query.page);
  return pairs;
}

/**
 * Link to the same listing with some keys changed. Any change except an
 * explicit page resets to page 1, so a filter never lands on an empty page 4.
 */
export function hrefFor(basePath, query, patch = {}) {
  const next = { ...query, ...patch };
  if (!("page" in patch)) next.page = 1;
  const qs = queryPairs(next)
    .map(([k, v]) => `${k}=${enc(v)}`)
    .join("&");
  return qs ? `${basePath}?${qs}` : basePath;
}

/** Link that adds the value to a list filter, or removes it if already there. */
export function toggleHref(basePath, query, key, value) {
  const list = query[key] ?? [];
  const next = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
  return hrefFor(basePath, query, { [key]: next });
}

/** Number of active facet selections (price counts as one). */
export function activeCount(query, ignore = []) {
  let n = 0;
  for (const key of LIST_KEYS) if (!ignore.includes(key)) n += query[key]?.length ?? 0;
  if (query.min != null || query.max != null) n += 1;
  if (query.tag) n += 1;
  return n;
}
