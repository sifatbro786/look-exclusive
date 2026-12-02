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
import { brands as seedBrands, categories as seedCategories, frameShapes } from "@/data/seed/taxonomy";
import { toCard, leadVariant } from "@/lib/catalog/view";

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
  return seedBrands;
}

export async function getFrameShapes() {
  "use cache";
  cached();
  return frameShapes.map((s) => ({
    ...s,
    count: seedProducts.filter((p) => p.attributes?.frameShape === s.slug).length,
  }));
}

const SORTS = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => (leadVariant(a)?.price ?? 0) - (leadVariant(b)?.price ?? 0),
  "price-desc": (a, b) => (leadVariant(b)?.price ?? 0) - (leadVariant(a)?.price ?? 0),
};

/**
 * Filtered, sorted, paginated product cards.
 * All filters are optional; unknown values simply match nothing.
 */
export async function getProducts({
  category,
  brand,
  shape,
  gender,
  lens,
  tag,
  onSale,
  q,
  sort = "newest",
  page = 1,
  perPage = 12,
} = {}) {
  "use cache";
  cached();

  const needle = q?.trim().toLowerCase();
  let list = seedProducts.filter((p) => {
    if (category && p.category !== category) return false;
    if (brand && p.brand !== brand) return false;
    if (shape && p.attributes?.frameShape !== shape) return false;
    if (gender && p.gender !== gender && p.gender !== "unisex") return false;
    if (lens && !p.attributes?.lens?.includes(lens)) return false;
    if (tag && !p.tags?.includes(tag)) return false;
    if (onSale) {
      const lead = leadVariant(p);
      if (!(lead?.compareAtPrice > lead?.price)) return false;
    }
    if (needle) {
      const hay = `${p.name} ${brandsBySlug[p.brand]?.name ?? ""} ${p.category}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });

  list = [...list].sort(SORTS[sort] ?? SORTS.newest);
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const slice = list.slice((currentPage - 1) * perPage, currentPage * perPage);

  return {
    products: slice.map((p) => toCard(p, brandsBySlug)),
    total,
    totalPages,
    currentPage,
  };
}

export async function getProductBySlug(slug) {
  "use cache";
  cached();
  const p = seedProducts.find((x) => x.slug === slug);
  if (!p) return null;
  return { ...p, brandName: brandsBySlug[p.brand]?.name ?? "" };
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

/** Active homepage banners, in display order. Phase 3: Banner model + schedule. */
export async function getBanners() {
  "use cache";
  cacheLife("hours");
  cacheTag("banners");
  return seedBanners;
}
