// Client side checks for the checkout form. They only make the form pleasant;
// express-validator / zod repeats every rule on the server in Phase 3.

import { DISTRICTS } from "@/lib/data/locations";

const BD_MOBILE = /^(?:\+?88)?01[3-9]\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** "+880 1712-345678" -> "01712345678"; returns "" when it is not a BD mobile. */
export function normalizePhone(raw) {
  const digits = String(raw ?? "").replace(/[\s-]/g, "");
  if (!BD_MOBILE.test(digits)) return "";
  return digits.replace(/^\+?88/, "");
}

export const PAYMENT_METHODS = ["cod", "online"];

export function validateCheckout(f) {
  const errors = {};
  const name = String(f.name ?? "").trim();
  if (name.length < 2) errors.name = "Enter your full name.";
  if (!normalizePhone(f.phone)) errors.phone = "Enter a Bangladesh mobile number, like 01712345678.";
  const email = String(f.email ?? "").trim();
  if (email && !EMAIL.test(email)) errors.email = "That email does not look right.";
  if (!DISTRICTS.includes(f.district)) errors.district = "Choose your district.";
  if (String(f.area ?? "").trim().length < 2) errors.area = "Enter your area or thana.";
  if (String(f.address ?? "").trim().length < 8) errors.address = "Enter house, road and landmark so the rider can find you.";
  if (!PAYMENT_METHODS.includes(f.payment)) errors.payment = "Choose how you want to pay.";
  return { ok: Object.keys(errors).length === 0, errors };
}
