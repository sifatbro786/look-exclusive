// Power lens pricing: package price + a surcharge read from a power grid.
//
// Pure functions with no React and no imports, on purpose: the product page
// uses them to show a live price, and Phase 3's pricingService must call the
// SAME quoteLens() with the catalogue loaded from MongoDB. The client only ever
// sends { package slug, prescription }; it never sends a price.

const isBlank = (v) => v === "" || v == null;
const num = (v) => (isBlank(v) ? 0 : Number(v));

/**
 * The same lens can be written two ways: +1.00 / -3.00 x 90 is identical to
 * -2.00 / +3.00 x 180. Doctors here use both, so everything is priced in the
 * minus cylinder form; otherwise one lens would have two prices.
 */
export function toMinusCyl({ sph, cyl }) {
  const s = num(sph);
  const c = num(cyl);
  return c > 0 ? { sph: s + c, cyl: -c } : { sph: s, cyl: c };
}

/** Where one eye falls in the grid. null when no SPH is chosen yet. */
function locate(grid, eye) {
  if (!eye || isBlank(eye.sph) || !Number.isFinite(Number(eye.sph)) || !Number.isFinite(num(eye.cyl))) return null;
  const { sph, cyl } = toMinusCyl(eye);
  const row = grid.rows.findIndex((r) => sph >= -r.minus && sph <= r.plus);
  const col = grid.cols.findIndex((c) => Math.abs(cyl) <= c);
  const surcharge = row < 0 || col < 0 ? null : grid.cells[row][col];
  return { row, col, surcharge };
}

export const packagesFor = (catalogue, type, brand) => catalogue.packages.filter((p) => p.type === type && (!brand || p.brand === brand));

/** Brands that have at least one lens of this type, with their lowest price. */
export function brandsFor(catalogue, type) {
  return catalogue.brands
    .map((b) => ({ ...b, from: Math.min(...packagesFor(catalogue, type, b.slug).map((p) => p.price)) }))
    .filter((b) => Number.isFinite(b.from));
}

/** Package with its type, brand and grid attached, or null for an unknown slug. */
export function resolveLens(catalogue, slug) {
  const pack = catalogue.packages.find((p) => p.slug === slug);
  if (!pack) return null;
  return {
    ...pack,
    type: catalogue.types.find((t) => t.slug === pack.type),
    brand: catalogue.brands.find((b) => b.slug === pack.brand),
    grid: catalogue.grids.find((g) => g.slug === pack.grid) ?? null,
  };
}

/**
 * Price of a resolved lens for a prescription.
 *
 * status:
 *   final     both eyes known, this is the price
 *   estimate  power not (fully) known: typed half way, uploaded, or sent later.
 *             The price is a "from" price and staff confirm it by phone
 *   quote     the power is off the price list; price is null and it cannot be
 *             ordered online
 *
 * The eye with the higher surcharge sets the price of the pair: both lenses are
 * made in the same material so the glasses look and weigh the same on each side.
 */
export function quoteLens(lens, rx) {
  const base = lens.price;
  if (!lens.grid) return { status: "final", base, surcharge: 0, price: base, eyes: {}, lead: null };

  const typed = rx?.method === "type";
  const eyes = { right: typed ? locate(lens.grid, rx.right) : null, left: typed ? locate(lens.grid, rx.left) : null };
  const known = [eyes.right, eyes.left].filter(Boolean);

  const off = known.find((e) => e.surcharge == null);
  if (off) return { status: "quote", base, surcharge: null, price: null, eyes, lead: off };

  const lead = known.reduce((top, e) => (!top || e.surcharge > top.surcharge ? e : top), null);
  const surcharge = lead?.surcharge ?? 0;
  return { status: known.length === 2 ? "final" : "estimate", base, surcharge, price: base + surcharge, eyes, lead };
}

/** Name shown on cart lines and orders. The house brand is left out. */
export function lensLabel(lens, houseBrand) {
  const name = lens.brand && lens.brand.name !== houseBrand ? `${lens.brand.name} ${lens.name}` : lens.name;
  return lens.type?.rx === "single" ? `${lens.type.name}, ${name}` : name;
}
