import { describe, it, expect } from "vitest";
import { lensCatalogue as cat } from "../data/seed/lenses";
import { siteConfig } from "../lib/site-config";
import { brandsFor, lensLabel, packagesFor, quoteLens, resolveLens, toMinusCyl } from "../lib/lens/pricing";
import { emptyPrescription, prescriptionFor, validatePrescription } from "../lib/store/prescription";

const eye = (sph, cyl = "", axis = "", add = "") => ({ sph, cyl, axis, add });
const typed = (right, left) => ({ ...emptyPrescription(), right, left });
const clear = resolveLens(cat, "sv-clear");

describe("catalogue seed (the same rules the admin must enforce)", () => {
  it("has unique slugs and only valid references", () => {
    expect(new Set(cat.packages.map((p) => p.slug)).size).toBe(cat.packages.length);
    for (const p of cat.packages) {
      const l = resolveLens(cat, p.slug);
      expect(l.type, p.slug).toBeTruthy();
      expect(l.brand, p.slug).toBeTruthy();
      expect(p.price).toBeGreaterThan(0);
      if (l.type.rx === "none") expect(l.grid).toBeNull();
      else expect(l.grid, p.slug).toBeTruthy();
    }
  });
  it("has full grids that never get cheaper as the power goes up", () => {
    const val = (v) => (v == null ? Infinity : v);
    for (const g of cat.grids) {
      expect(g.cells).toHaveLength(g.rows.length);
      expect(g.cells[0][0]).toBe(0);
      g.cells.forEach((row, r) => {
        expect(row).toHaveLength(g.cols.length);
        row.forEach((v, c) => {
          if (c) expect(val(v)).toBeGreaterThanOrEqual(val(row[c - 1]));
          if (r) expect(val(v)).toBeGreaterThanOrEqual(val(g.cells[r - 1][c]));
        });
      });
      for (let r = 1; r < g.rows.length; r += 1) {
        expect(g.rows[r].minus).toBeGreaterThan(g.rows[r - 1].minus);
        expect(g.rows[r].plus).toBeGreaterThan(g.rows[r - 1].plus);
      }
    }
  });
  it("offers all three brands for single vision and matches the advertised from price", () => {
    expect(brandsFor(cat, "single-vision").map((b) => b.slug)).toEqual(["look-exclusive", "zeiss", "essilor"]);
    expect(brandsFor(cat, "zero-power").map((b) => b.slug)).toEqual(["look-exclusive"]);
    expect(Math.min(...packagesFor(cat, "single-vision").map((p) => p.price))).toBe(siteConfig.policies.lensFrom);
  });
});

describe("quoteLens", () => {
  it("charges nothing extra up to -6.00 / +4.00 with CYL 2.00", () => {
    expect(quoteLens(clear, typed(eye("-6.00", "-2.00", "90"), eye("+4.00")))).toMatchObject({ status: "final", price: 800, surcharge: 0 });
  });
  it("moves to the next band one step past the limit", () => {
    expect(quoteLens(clear, typed(eye("-6.25"), eye("-1.00"))).surcharge).toBe(800);
    expect(quoteLens(clear, typed(eye("+4.25"), eye("0.00"))).surcharge).toBe(800);
    expect(quoteLens(clear, typed(eye("-1.00", "-2.25", "90"), eye("-1.00"))).surcharge).toBe(500);
  });
  it("lets the stronger eye set the price, whichever side it is", () => {
    const a = quoteLens(clear, typed(eye("-9.50", "-3.75", "90"), eye("-1.00")));
    const b = quoteLens(clear, typed(eye("-1.00"), eye("-9.50", "-3.75", "90")));
    expect(a.price).toBe(800 + 2600);
    expect(b.price).toBe(a.price);
    expect(a.lead).toBe(a.eyes.right);
    expect(b.lead).toBe(b.eyes.left);
  });
  it("prices plus and minus cylinder notation of the same lens the same", () => {
    expect(toMinusCyl({ sph: "-2.00", cyl: "+3.00" })).toEqual({ sph: 1, cyl: -3 });
    const minus = quoteLens(clear, typed(eye("-5.00", "-3.00", "90"), eye("-5.00", "-3.00", "90")));
    const plus = quoteLens(clear, typed(eye("-8.00", "+3.00", "180"), eye("-8.00", "+3.00", "180")));
    expect(plus.price).toBe(minus.price);
  });
  it("is an estimate until both eyes have an SPH, and for upload or later", () => {
    expect(quoteLens(clear, emptyPrescription())).toMatchObject({ status: "estimate", price: 800 });
    expect(quoteLens(clear, typed(eye("-7.00"), eye("")))).toMatchObject({ status: "estimate", price: 1600 });
    // A power typed before switching to upload must not leak into the price.
    expect(quoteLens(clear, { ...typed(eye("-9.00"), eye("-9.00")), method: "upload" })).toMatchObject({ status: "estimate", price: 800 });
  });
  it("gives no price for an empty cell or a power outside the grid", () => {
    expect(quoteLens(clear, typed(eye("-12.00", "-6.00", "10"), eye("-1.00")))).toMatchObject({ status: "quote", price: null });
    expect(quoteLens(clear, typed(eye("+12.00", "+4.00", "10"), eye("-1.00")))).toMatchObject({ status: "quote", price: null });
  });
  it("has a fixed price for zero power", () => {
    expect(quoteLens(resolveLens(cat, "zp-blue-cut"), null)).toMatchObject({ status: "final", price: 900 });
  });
  it("returns null for an unknown lens", () => expect(resolveLens(cat, "nope")).toBeNull());
  it("names the lens for the cart without repeating the house brand", () => {
    expect(lensLabel(clear, "Look Exclusive")).toBe("Single vision, Clear lens");
    expect(lensLabel(resolveLens(cat, "sv-zeiss-chrome"), "Look Exclusive")).toBe("Single vision, ZEISS DuraVision Chrome UV");
  });
});

describe("prescription per lens type", () => {
  const rx = typed(eye("-1.00", "", "", "+2.00"), eye("-1.00", "", "", "+2.00"));
  it("drops ADD for single vision and everything for zero power", () => {
    expect(prescriptionFor(rx, "single").right.add).toBe("");
    expect(prescriptionFor(rx, "progressive").right.add).toBe("+2.00");
    expect(prescriptionFor(rx, "none")).toBeNull();
  });
  it("needs ADD only for progressive lenses", () => {
    const noAdd = typed(eye("-1.00"), eye("-1.00"));
    expect(validatePrescription(noAdd).ok).toBe(true);
    const r = validatePrescription(noAdd, { needsAdd: true });
    expect(Object.keys(r.errors).sort()).toEqual(["left.add", "right.add"]);
    expect(validatePrescription(rx, { needsAdd: true }).ok).toBe(true);
  });
});
