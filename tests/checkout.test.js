import { describe, it, expect } from "vitest";
import { calculateCheckout } from "../lib/checkout/calculate";
import { normalizePhone, validateCheckout } from "../lib/checkout/validate";

const good = { name: "Rahim Uddin", phone: "01712-345678", email: "", district: "Dhaka", area: "Mirpur 10", address: "House 4, Road 2, near the mosque", payment: "cod" };

describe("normalizePhone", () => {
  it("accepts the common BD spellings", () => {
    for (const p of ["01712345678", "+8801712345678", "8801712345678", "01712-345 678"]) expect(normalizePhone(p)).toBe("01712345678");
  });
  it("rejects landlines, short and foreign numbers", () => {
    for (const p of ["0212345678", "0171234567", "01212345678", "+14155550123", ""]) expect(normalizePhone(p)).toBe("");
  });
});

describe("validateCheckout", () => {
  it("passes a complete form with no email", () => expect(validateCheckout(good).ok).toBe(true));
  it("flags each missing field", () => {
    const r = validateCheckout({ payment: "cash" });
    expect(Object.keys(r.errors).sort()).toEqual(["address", "area", "district", "name", "payment", "phone"]);
  });
  it("only checks email when given", () => {
    expect(validateCheckout({ ...good, email: "nope" }).errors.email).toBeTruthy();
    expect(validateCheckout({ ...good, email: "a@b.co" }).ok).toBe(true);
  });
  it("rejects a district outside the list", () => expect(validateCheckout({ ...good, district: "Atlantis" }).errors.district).toBeTruthy());
});

describe("calculateCheckout (preview)", () => {
  const items = [{ qty: 2, unitPrice: 990 }];
  it("shows no shipping until a district is chosen", async () => {
    expect(await calculateCheckout(items, {})).toMatchObject({ shipping: 0, shippingKnown: false, total: 1980 });
  });
  it("charges inside and outside Dhaka differently", async () => {
    expect((await calculateCheckout(items, { district: "Dhaka" })).shipping).toBe(70);
    expect((await calculateCheckout(items, { district: "Sylhet" })).shipping).toBe(130);
  });
  it("is free above the threshold", async () => {
    const r = await calculateCheckout([{ qty: 1, unitPrice: 5000 }], { district: "Sylhet" });
    expect(r).toMatchObject({ shipping: 0, freeShipping: true, total: 5000 });
  });
});
