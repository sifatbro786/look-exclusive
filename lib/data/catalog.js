// Catalogue data access for server components.
//
// Phase 1 reads the seed files. Phase 3 replaces the bodies with Mongoose
// queries and keeps the signatures and return shapes, so pages do not change.
// The list envelope deliberately matches Footpath's /api/products:
//   { products, total, totalPages, currentPage }
//
// Every reader is a cached function tagged "catalog", so in Phase 3 an admin
// edit can call revalidateTag("catalog") (or a narrower tag) and the storefront
// refreshes without a rebuild.

import { cacheLife, cacheTag } from "next/cache";
import { products as seedProducts } from "@/data/seed/products";
import { banners as seedBanners } from "@/data/seed/banners";
import { lensCatalogue } from "@/data/seed/lenses";
import { brands as seedBrands, categories as seedCategories, frameShapes, lensTypes } from "@/data/seed/taxonomy";
import { toCard, leadVariant } from "@/lib/catalog/view";
import { discountPercent } from "@/lib/format";

const brandsBySlug = Object.fromEntries(seedBrands.map((b) => [b.slug, b]));

function cached() {
  cacheLife("hours");
  cacheTag("catalog");
}

export async function getCategories() {
  "use cache";
  cached();
  return seedCategories.map((c) => ({
    ...c,
    count: seedProducts.filter((p) => p.category === c.slug).length,
  }));
}

export async function getBrands() {
  "use cache";
  cached();
  return seedBrands.map((b) => ({ ...b, count: seedProducts.filter((p) => p.brand === b.slug).length }));
}

export async function getFrameShapes() {
  "use cache";
  cached();
  return frameShapes.map((s) => ({
    ...s,
    count: seedProducts.filter((p) => p.attributes?.frameShape === s.slug).length,
  }));
}

// ---------------------------------------------------------------------------
// Listing queries
// ---------------------------------------------------------------------------

const categoryName = Object.fromEntries(seedCategories.map((c) => [c.slug, c.shortName ?? c.name]));

const asList = (v) => (v == null || v === "" ? [] : Array.isArray(v) ? v : [v]);

/** What the shopper actually pays: a live flash price beats the list price. */
function effectivePrice(p) {
  const lead = leadVariant(p)?.price ?? p.price ?? 0;
  return p.flashSale ? Math.min(lead, p.flashSale.price) : lead;
}

function isOnSale(p) {
  const lead = leadVariant(p);
  return p.flashSale != null || (lead?.compareAtPrice ?? 0) > (lead?.price ?? 0);
}

function discountOf(p) {
  const lead = leadVariant(p);
  if (!lead) return 0;
  const compare = p.flashSale ? Math.max(lead.price, lead.compareAtPrice ?? 0) : lead.compareAtPrice;
  return discountPercent(effectivePrice(p), compare);
}

// Search text per product, built once. Plain substring matching on lowercase
// tokens: no regex is built from user input, so there is nothing to escape.
const haystack = new Map(
  seedProducts.map((p) => {
    const colours = p.variantOptions?.find((o) => o.name === "Colour")?.values.map((v) => v.value) ?? [];
    const text = [
      p.name,
      brandsBySlug[p.brand]?.name,
      categoryName[p.category],
      p.category.replace(/-/g, " "),
      p.attributes?.frameShape?.replace(/-/g, " "),
      ...(p.attributes?.lens ?? []),
      ...colours,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return [p.id, text];
  }),
);

function normalize(f = {}) {
  return {
    category: asList(f.category),
    brand: asList(f.brand),
    shape: asList(f.shape),
    gender: asList(f.gender),
    lens: asList(f.lens),
    warranty: asList(f.warranty),
    tag: f.tag || null,
    onSale: Boolean(f.onSale),
    min: Number.isFinite(f.min) ? f.min : null,
    max: Number.isFinite(f.max) ? f.max : null,
    tokens: String(f.q ?? "").toLowerCase().split(/\s+/).filter(Boolean).slice(0, 6),
  };
}

/** Does the product pass every filter except the ones named in `skip`? */
function matches(p, f, skip = []) {
  const use = (k) => !skip.includes(k);
  if (use("category") && f.category.length && !f.category.includes(p.category)) return false;
  if (use("brand") && f.brand.length && !f.brand.includes(p.brand)) return false;
  if (use("shape") && f.shape.length && !f.shape.includes(p.attributes?.frameShape)) return false;
  // Unisex frames fit either gender filter.
  if (use("gender") && f.gender.length && !(f.gender.includes(p.gender) || p.gender === "unisex")) return false;
  if (use("lens") && f.lens.length && !f.lens.some((l) => p.attributes?.lens?.includes(l))) return false;
  if (use("warranty") && f.warranty.length && !f.warranty.includes(p.phone?.warranty)) return false;
  if (f.tag && !p.tags?.includes(f.tag)) return false;
  if (f.onSale && !isOnSale(p)) return false;
  if (f.tokens.length) {
    const hay = haystack.get(p.id) ?? "";
    if (!f.tokens.every((t) => hay.includes(t))) return false;
  }
  if (use("price")) {
    const price = effectivePrice(p);
    if (f.min != null && price < f.min) return false;
    if (f.max != null && price > f.max) return false;
  }
  return true;
}

const SORTS = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => effectivePrice(a) - effectivePrice(b),
  "price-desc": (a, b) => effectivePrice(b) - effectivePrice(a),
  discount: (a, b) => discountOf(b) - discountOf(a) || b.createdAt.localeCompare(a.createdAt),
};

/**
 * Filtered, sorted, paginated product cards. List filters accept a slug or an
 * array of slugs (OR within a filter, AND across filters). Unknown values
 * simply match nothing. Cards carry flashPrice when the product has a flash
 * sale; in Phase 3 the server drops it once the sale has ended.
 */
export async function getProducts({ sort = "newest", page = 1, perPage = 12, ...filters } = {}) {
  "use cache";
  cached();

  const f = normalize(filters);
  const list = seedProducts.filter((p) => matches(p, f)).sort(SORTS[sort] ?? SORTS.newest);

  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const slice = list.slice((currentPage - 1) * perPage, currentPage * perPage);

  return {
    products: slice.map((p) => ({
      ...toCard(p, brandsBySlug),
      ...(p.flashSale ? { flashPrice: p.flashSale.price, endsAt: p.flashSale.endsAt } : {}),
    })),
    total,
    totalPages,
    currentPage,
  };
}

/**
 * Filter options with live counts. Each facet is counted against every OTHER
 * active filter (its own selection is ignored), the usual faceted-search rule,
 * so picking "Round" still shows how many "Square" frames you could switch to.
 * Options with no results are dropped unless they are currently selected.
 * Same filter argument as getProducts (sort/page are ignored).
 */
export async function getFacets({ sort, page, perPage, ...filters } = {}) {
  "use cache";
  cached();

  const f = normalize(filters);
  const valueOf = {
    category: (p, s) => p.category === s,
    brand: (p, s) => p.brand === s,
    shape: (p, s) => p.attributes?.frameShape === s,
    gender: (p, s) => p.gender === s || p.gender === "unisex",
    lens: (p, s) => Boolean(p.attributes?.lens?.includes(s)),
    warranty: (p, s) => p.phone?.warranty === s,
  };

  const build = (key, options) =>
    options
      .map((o) => ({
        ...o,
        count: seedProducts.filter((p) => matches(p, f, [key]) && valueOf[key](p, o.slug)).length,
      }))
      .filter((o) => o.count > 0 || f[key].includes(o.slug));

  const priced = seedProducts.filter((p) => matches(p, f, ["price"])).map(effectivePrice);

  return {
    category: build("category", seedCategories.map((c) => ({ slug: c.slug, name: c.shortName ?? c.name }))),
    brand: build("brand", seedBrands).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)),
    shape: build("shape", frameShapes),
    gender: build("gender", [
      { slug: "men", name: "Men" },
      { slug: "women", name: "Women" },
    ]),
    lens: build(
      "lens",
      Object.entries(lensTypes).map(([slug, l]) => ({ slug, name: l.name })),
    ),
    warranty: build("warranty", [
      { slug: "official", name: "Official warranty" },
      { slug: "unofficial", name: "Unofficial" },
    ]),
    price: priced.length ? { min: Math.min(...priced), max: Math.max(...priced) } : null,
  };
}

export async function getProductBySlug(slug) {
  "use cache";
  cached();
  const p = seedProducts.find((x) => x.slug === slug);
  if (!p) return null;
  return { ...p, brandName: brandsBySlug[p.brand]?.name ?? "" };
}

/**
 * Other products to show under a product page. Same category only, ranked by
 * shared brand, then shared frame shape, then closeness in price; ties go to
 * the newer product. Cards carry flashPrice like every other listing.
 */
export async function getRelatedProducts(slug, limit = 4) {
  "use cache";
  cached();
  const self = seedProducts.find((p) => p.slug === slug);
  if (!self) return [];
  const base = effectivePrice(self);
  const score = (p) =>
    (p.brand === self.brand ? 4 : 0) +
    (self.attributes?.frameShape && p.attributes?.frameShape === self.attributes.frameShape ? 2 : 0) -
    Math.min(1.5, Math.abs(effectivePrice(p) - base) / Math.max(base, 1));
  return seedProducts
    .filter((p) => p.category === self.category && p.slug !== slug)
    .sort((a, b) => score(b) - score(a) || b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit)
    .map((p) => ({
      ...toCard(p, brandsBySlug),
      ...(p.flashSale ? { flashPrice: p.flashSale.price, endsAt: p.flashSale.endsAt } : {}),
    }));
}

export async function getAllProductSlugs() {
  "use cache";
  cached();
  return seedProducts.map((p) => p.slug);
}

/**
 * Products with a flash price. The end time is returned so the client can run
 * the countdown and hide an expired deal without waiting for revalidation.
 */
export async function getFlashDeals(limit = 3) {
  "use cache";
  cached();
  return seedProducts
    .filter((p) => p.flashSale)
    .slice(0, limit)
    .map((p) => ({
      ...toCard(p, brandsBySlug),
      flashPrice: p.flashSale.price,
      endsAt: p.flashSale.endsAt,
    }));
}

/**
 * Power lens catalogue: { types, brands, grids, packages }. Its own tag, so an
 * admin price edit does not flush every product listing. Phase 3: active
 * documents only, in display order, same shape.
 */
export async function getLensCatalogue() {
  "use cache";
  cacheLife("hours");
  cacheTag("lenses");
  return lensCatalogue;
}

/** Active homepage banners, in display order. Phase 3: Banner model + schedule. */
export async function getBanners() {
  "use cache";
  cacheLife("hours");
  cacheTag("banners");
  return seedBanners;
}
