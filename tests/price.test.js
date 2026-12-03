import { describe, it, expect } from "vitest";
import { displayPrice } from "../lib/catalog/price";

const variant = { price: 1450, compareAtPrice: 1900 };

describe("displayPrice", () => {
  it("uses the variant price and compare price", () => {
    expect(displayPrice({}, variant)).toMatchObject({ price: 1450, compareAt: 1900, discount: 24, flash: false });
  });
  it("applies a flash price and keeps the larger compare price", () => {
    expect(displayPrice({ flashSale: { price: 1190 } }, variant)).toMatchObject({ price: 1190, compareAt: 1900, flash: true });
  });
  it("never shows a flash price above the variant price", () => {
    expect(displayPrice({ flashSale: { price: 2000 } }, { price: 1450, compareAtPrice: null }).price).toBe(1450);
  });
  it("hides a compare price that is not higher", () => {
    expect(displayPrice({}, { price: 990, compareAtPrice: 990 }).compareAt).toBeNull();
    expect(displayPrice({}, { price: 990 }).discount).toBe(0);
  });
});
