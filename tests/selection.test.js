import { describe, it, expect } from "vitest";
import { reconcileSelection } from "../lib/store/selection";
import { defaultSelection, findVariant } from "../lib/store/variants";

// Phone shape: Colour x Memory with a hole. Black has no 8/256 GB.
const V = (colour, memory, stock, price = 100) => ({
  options: [
    { name: "Colour", value: colour },
    { name: "Memory", value: memory },
  ],
  stock,
  price,
});
const variants = [V("White", "6/128 GB", 5), V("White", "8/256 GB", 3), V("Black", "6/128 GB", 0), V("Black", "8/128 GB", 4)];

describe("reconcileSelection", () => {
  it("keeps the other axes when the combination exists", () => {
    const next = reconcileSelection(variants, { Colour: "White", Memory: "6/128 GB" }, "Colour", "White");
    expect(next).toEqual({ Colour: "White", Memory: "6/128 GB" });
  });

  it("allows a sold out combination that exists, so the page can say so", () => {
    const next = reconcileSelection(variants, { Colour: "White", Memory: "6/128 GB" }, "Colour", "Black");
    expect(next).toEqual({ Colour: "Black", Memory: "6/128 GB" });
    expect(findVariant(variants, next).stock).toBe(0);
  });

  it("moves the other axis when the combination does not exist", () => {
    // Black + 8/256 GB does not exist: nearest real Black variant in stock.
    const next = reconcileSelection(variants, { Colour: "White", Memory: "8/256 GB" }, "Colour", "Black");
    expect(next).toEqual({ Colour: "Black", Memory: "8/128 GB" });
    expect(findVariant(variants, next)).not.toBeNull();
  });

  it("returns the current selection for a value no variant has", () => {
    const cur = { Colour: "White", Memory: "6/128 GB" };
    expect(reconcileSelection(variants, cur, "Colour", "Pink")).toEqual(cur);
  });

  it("always yields a buyable-or-existing variant from the default selection", () => {
    const start = defaultSelection(variants);
    for (const axis of ["Colour", "Memory"]) {
      for (const v of variants.flatMap((x) => x.options.filter((o) => o.name === axis))) {
        expect(findVariant(variants, reconcileSelection(variants, start, axis, v.value))).not.toBeNull();
      }
    }
  });
});
