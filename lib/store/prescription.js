// Eye power ("prescription") for power glasses: option lists, validation and
// the cart line identity. Pure functions, no React, so they are unit tested.
//
// Nothing here prices anything. The lens price shown on the page is display
// copy (lib/lens/pricing.js); the server recomputes it at checkout (Phase 3).

export const RX_METHODS = ["type", "upload", "later"];
export const RX_FILE_MAX = 5 * 1024 * 1024;
export const RX_FILE_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];

const range = (from, to, step) => {
  const out = [];
  for (let n = Math.round(from / step); n <= Math.round(to / step); n += 1) out.push(Math.round(n * step * 100) / 100);
  return out;
};

/** -1.5 -> "-1.50", 2 -> "+2.00", 0 -> "0.00". */
export function formatDiopter(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return "";
  if (v === 0) return "0.00";
  return `${v > 0 ? "+" : "-"}${Math.abs(v).toFixed(2)}`;
}

const toOptions = (values) => values.map((n) => ({ value: formatDiopter(n), label: n === 0 ? "Plano 0.00" : formatDiopter(n) }));

export const SPH_OPTIONS = toOptions(range(-12, 12, 0.25));
export const CYL_OPTIONS = toOptions(range(-6, 6, 0.25));
export const ADD_OPTIONS = toOptions(range(0.75, 3.5, 0.25));

const emptyEye = () => ({ sph: "", cyl: "", axis: "", add: "" });

export function emptyPrescription() {
  return { method: "type", right: emptyEye(), left: emptyEye(), pd: "", file: null };
}

const isBlank = (v) => v === "" || v == null;

/**
 * The part of the form that matters for the chosen lens type (`rx` on the lens
 * type). Zero power has no prescription, and an ADD typed for a progressive
 * lens must not follow the shopper into a single vision order.
 */
export function prescriptionFor(rx, rxMode) {
  if (!rxMode || rxMode === "none") return null;
  if (rxMode === "progressive" || rx.method !== "type") return rx;
  return { ...rx, right: { ...rx.right, add: "" }, left: { ...rx.left, add: "" } };
}

function validateEye(eye, side, errors, needsAdd) {
  if (isBlank(eye.sph) || !Number.isFinite(Number(eye.sph))) errors[`${side}.sph`] = "Select sphere";
  const cyl = Number(eye.cyl);
  if (!isBlank(eye.cyl) && cyl !== 0) {
    const axis = Number(eye.axis);
    // Axis only means something with a cylinder, and then it is mandatory.
    if (isBlank(eye.axis) || !Number.isInteger(axis) || axis < 1 || axis > 180) errors[`${side}.axis`] = "Axis 1 to 180";
  }
  if (isBlank(eye.add)) {
    if (needsAdd) errors[`${side}.add`] = "Select ADD";
  } else {
    const add = Number(eye.add);
    if (!Number.isFinite(add) || add < 0.25 || add > 4) errors[`${side}.add`] = "Add 0.25 to 4.00";
  }
}

/**
 * @param {{ needsAdd?: boolean }} [opts] needsAdd: progressive and bifocal lenses
 * @returns {{ ok: boolean, errors: Record<string,string> }}
 */
export function validatePrescription(rx, { needsAdd = false } = {}) {
  const errors = {};
  if (!rx || !RX_METHODS.includes(rx.method)) return { ok: false, errors: { method: "Choose how to send your power" } };

  if (rx.method === "upload") {
    if (!rx.file) errors.file = "Attach a photo of your prescription";
    else if (!RX_FILE_TYPES.includes(rx.file.type)) errors.file = "Use a JPG, PNG, WebP or PDF";
    else if (rx.file.size > RX_FILE_MAX) errors.file = "File is over 5 MB";
  }

  if (rx.method === "type") {
    validateEye(rx.right ?? emptyEye(), "right", errors, needsAdd);
    validateEye(rx.left ?? emptyEye(), "left", errors, needsAdd);
    if (!isBlank(rx.pd)) {
      const pd = Number(rx.pd);
      if (!Number.isFinite(pd) || pd < 40 || pd > 80) errors.pd = "PD is usually 40 to 80 mm";
    }
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

const eyeText = (e) => [e.sph, !isBlank(e.cyl) && Number(e.cyl) !== 0 ? `${e.cyl} x ${e.axis}` : null, !isBlank(e.add) ? `add ${e.add}` : null].filter(Boolean).join(" / ");

/** One line for the cart and the order: "R -1.25 / -0.50 x 90, L -1.00, PD 63". */
export function prescriptionSummary(rx) {
  if (!rx) return "";
  if (rx.method === "upload") return rx.file ? `Prescription photo: ${rx.file.name}` : "Prescription photo";
  if (rx.method === "later") return "Power to be confirmed by phone";
  const pd = !isBlank(rx.pd) ? `, PD ${rx.pd}` : "";
  return `R ${eyeText(rx.right)}, L ${eyeText(rx.left)}${pd}`;
}

/**
 * Extra part of a cart line key. A frame bought with two different lenses or
 * two different prescriptions is two lines. This is deliberately NOT part of
 * the variant options: options are the stock key, and a lens must never change
 * which variant's stock gets decremented.
 */
export function lensLineKey(lensSlug, rx) {
  if (!lensSlug) return "";
  const body = rx?.method === "upload" ? `upload:${rx.file?.name}:${rx.file?.size}` : prescriptionSummary(rx);
  return `lens=${lensSlug}|${String(body).toLowerCase()}`;
}

/** What goes into the cart line: no File object, it cannot live in localStorage. */
export function serializePrescription(rx) {
  if (rx.method === "upload") {
    // Phase 3 uploads the file when the line is added; until then only the
    // metadata is kept and the flag tells checkout the photo is still needed.
    return { method: "upload", file: rx.file ? { name: rx.file.name, size: rx.file.size, type: rx.file.type } : null, photoPending: true };
  }
  if (rx.method === "later") return { method: "later" };
  return { method: "type", right: { ...rx.right }, left: { ...rx.left }, pd: rx.pd };
}
