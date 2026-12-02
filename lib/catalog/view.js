// Translation from the stored Product shape to the flat view model the UI uses.
//
// Same idea as productMapper.js in the Footpath base: when Phase 3 swaps the
// seed file for MongoDB, only the data layer and this file care about the raw
// shape. Cards, rows and the home sections keep working untouched.

import { discountPercent, formatFrameSize } from "@/lib/format";

/** Cheapest variant that is in stock; falls back to the cheapest overall. */
export function leadVariant(product) {
  const variants = product.variants ?? [];
  if (!variants.length) return null;
  const inStock = variants.filter((v) => (v.stock ?? 0) > 0);
  const pool = inStock.length ? inStock : variants;
  return pool.reduce((best, v) => (v.price < best.price ? v : best));
}

export function totalStock(product) {
  return (product.variants ?? []).reduce((sum, v) => sum + (Number(v.stock) || 0), 0);
}

export function primaryImage(product) {
  return product.imageGroups?.[0]?.images?.[0] ?? null;
}

/** Second shot of the same colour first, else the first shot of the next colour. */
export function secondaryImage(product) {
  const groups = product.imageGroups ?? [];
  return groups[0]?.images?.[1] ?? groups[1]?.images?.[0] ?? null;
}

/** One short technical line under the card title. */
function metaLine(product) {
  if (product.attributes?.size) return formatFrameSize(product.attributes.size);
  const memory = product.variantOptions?.find((o) => o.name === "Memory");
  if (memory) return memory.values.map((v) => v.value.replace(" GB", "")).join("  ·  ") + " GB";
  return product.compatibleWith ?? "";
}

export function toCard(product, brandsBySlug = {}) {
  const lead = leadVariant(product);
  const price = lead?.price ?? product.price ?? 0;
  const compareAtPrice = lead?.compareAtPrice ?? null;
  const colours = product.variantOptions?.find((o) => o.name === "Colour")?.values ?? [];
  const lens = product.attributes?.lens ?? [];

  const badges = [];
  if (product.tags?.includes("new")) badges.push("New");
  if (lens.includes("polarized")) badges.push("Polarized");
  if (product.phone?.warranty) badges.push(product.phone.warranty === "official" ? "Official" : "Unofficial");
  if (product.phone?.network === "5G") badges.push("5G");

  return {
    id: product.id,
    slug: product.slug,
    href: `/product/${product.slug}`,
    name: product.name,
    brand: product.brand,
    brandName: brandsBySlug[product.brand]?.name ?? "",
    category: product.category,
    image: primaryImage(product),
    hoverImage: secondaryImage(product),
    art: product.art ?? null,
    price,
    compareAtPrice,
    discount: discountPercent(price, compareAtPrice),
    swatches: colours,
    meta: metaLine(product),
    badges,
    inStock: totalStock(product) > 0,
    lensEligible: Boolean(product.lensEligible),
  };
}
