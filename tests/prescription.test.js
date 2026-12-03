import { describe, it, expect } from "vitest";
import {
  ADD_OPTIONS,
  CYL_OPTIONS,
  SPH_OPTIONS,
  emptyPrescription,
  formatDiopter,
  lensLineKey,
  prescriptionSummary,
  serializePrescription,
  validatePrescription,
} from "../lib/store/prescription";
import { variantCartKey } from "../lib/store/variants";

const typed = (over = {}) => ({
  ...emptyPrescription(),
  right: { sph: "-1.25", cyl: "", axis: "", add: "" },
  left: { sph: "-1.00", cyl: "", axis: "", add: "" },
  ...over,
});

describe("diopter options", () => {
  it("formats with sign and two decimals", () => {
    expect(formatDiopter(-1.5)).toBe("-1.50");
    expect(formatDiopter(2)).toBe("+2.00");
    expect(formatDiopter(0)).toBe("0.00");
    expect(formatDiopter("abc")).toBe("");
  });
  it("builds the lists in quarter steps", () => {
    expect(SPH_OPTIONS[0].value).toBe("-12.00");
    expect(SPH_OPTIONS.at(-1).value).toBe("+12.00");
    expect(SPH_OPTIONS).toHaveLength(97);
    expect(CYL_OPTIONS).toHaveLength(49);
    expect(ADD_OPTIONS[0].value).toBe("+0.75");
    expect(SPH_OPTIONS.find((o) => o.value === "0.00").label).toMatch(/Plano/);
  });
});

describe("validatePrescription", () => {
  it("accepts a plain typed power", () => {
    expect(validatePrescription(typed()).ok).toBe(true);
  });
  it("requires sphere for both eyes", () => {
    const r = validatePrescription(typed({ left: { sph: "", cyl: "", axis: "", add: "" } }));
    expect(r.ok).toBe(false);
    expect(r.errors["left.sph"]).toBeTruthy();
    expect(r.errors["right.sph"]).toBeUndefined();
  });
  it("requires an axis once there is a cylinder, but not before", () => {
    expect(validatePrescription(typed({ right: { sph: "-1.00", cyl: "-0.50", axis: "", add: "" } })).errors["right.axis"]).toBeTruthy();
    expect(validatePrescription(typed({ right: { sph: "-1.00", cyl: "-0.50", axis: "181", add: "" } })).errors["right.axis"]).toBeTruthy();
    expect(validatePrescription(typed({ right: { sph: "-1.00", cyl: "-0.50", axis: "90", add: "" } })).ok).toBe(true);
    expect(validatePrescription(typed({ right: { sph: "-1.00", cyl: "0.00", axis: "", add: "" } })).ok).toBe(true);
  });
  it("checks the optional PD range", () => {
    expect(validatePrescription(typed({ pd: "63" })).ok).toBe(true);
    expect(validatePrescription(typed({ pd: "12" })).errors.pd).toBeTruthy();
    expect(validatePrescription(typed({ pd: "abc" })).errors.pd).toBeTruthy();
  });
  it("validates an uploaded file's type and size", () => {
    const base = { ...emptyPrescription(), method: "upload" };
    expect(validatePrescription(base).errors.file).toBeTruthy();
    expect(validatePrescription({ ...base, file: { name: "rx.jpg", size: 1000, type: "image/jpeg" } }).ok).toBe(true);
    expect(validatePrescription({ ...base, file: { name: "rx.exe", size: 1000, type: "application/x-msdownload" } }).ok).toBe(false);
    expect(validatePrescription({ ...base, file: { name: "rx.jpg", size: 6 * 1024 * 1024, type: "image/jpeg" } }).ok).toBe(false);
  });
  it("needs nothing for send-later and rejects an unknown method", () => {
    expect(validatePrescription({ ...emptyPrescription(), method: "later" }).ok).toBe(true);
    expect(validatePrescription({ method: "fax" }).ok).toBe(false);
    expect(validatePrescription(null).ok).toBe(false);
  });
});

describe("cart line identity", () => {
  it("is empty without a lens and distinct per lens and per power", () => {
    expect(lensLineKey(null, typed())).toBe("");
    const a = lensLineKey("clear", typed());
    expect(a).toBe(lensLineKey("clear", typed()));
    expect(a).not.toBe(lensLineKey("blue-cut", typed()));
    expect(a).not.toBe(lensLineKey("clear", typed({ pd: "63" })));
  });
  it("never touches the variant key, which is the stock key", () => {
    const options = [{ name: "Colour", value: "Navy" }];
    expect(variantCartKey("p1", options)).toBe("p1::colour::navy");
  });
  it("describes and serialises without keeping the File", () => {
    expect(prescriptionSummary(typed({ pd: "63" }))).toBe("R -1.25, L -1.00, PD 63");
    expect(prescriptionSummary({ method: "later" })).toMatch(/confirmed by phone/);
    const s = serializePrescription({ method: "upload", file: { name: "rx.jpg", size: 10, type: "image/jpeg" } });
    expect(s).toEqual({ method: "upload", file: { name: "rx.jpg", size: 10, type: "image/jpeg" }, photoPending: true });
  });
});
