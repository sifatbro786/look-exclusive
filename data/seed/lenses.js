// Seed for the power lens catalogue. Phase 3 inserts it into MongoDB and the
// admin owns it from then on (see HANDOVER, "Power lens system").
//
// EVERY PRICE HERE IS A PLACEHOLDER. CONFIRM with the client: which ZEISS and
// Essilor lenses the shop really stocks, the price of each, and the surcharges.
//
// All prices are for the PAIR of lenses, in BDT.

import { siteConfig } from "@/lib/site-config";

// `rx` drives the eye power step:
//   single      SPH / CYL / AXIS
//   progressive the same plus a mandatory ADD
//   none        no eye power at all, the step is skipped
const types = [
  { slug: "single-vision", name: "Single vision", note: "One power, for distance or for reading", rx: "single" },
  { slug: "progressive", name: "Progressive or bifocal", note: "Distance and reading in one lens", rx: "progressive" },
  { slug: "zero-power", name: "Zero power", note: "No eye power, blue cut for screens", rx: "none" },
];

const brands = [
  { slug: "look-exclusive", name: "Look Exclusive", note: "Clear, anti reflection, blue cut, photochromic", readyIn: siteConfig.policies.lensReadyDays },
  { slug: "zeiss", name: "ZEISS", note: "DuraVision coated lenses", readyIn: "10 to 15 working days" }, // CONFIRM
  { slug: "essilor", name: "Essilor", note: "Crizal, Eyezen and Varilux", readyIn: "10 to 15 working days" }, // CONFIRM
];

// Price by power. A row is an SPH range (minus and plus limits differ because
// plus lenses get thick in the middle sooner), a column is the highest CYL.
// A cell is added to the package price; null means "not on the list, ask us".
// Rows go from the weakest range to the strongest and the first match wins.
// The free cell (-6.00 / +4.00, CYL 2.00) is the range BD shops quote as standard.
const rows = [
  { minus: 6, plus: 4, index: "1.56" },
  { minus: 8, plus: 6, index: "1.60" },
  { minus: 10, plus: 8, index: "1.67" },
  { minus: 12, plus: 12, index: "1.74" },
];
const cols = [2, 4, 6];

const grids = [
  { slug: "house-single", name: "Look Exclusive single vision", rows, cols, cells: [[0, 500, 1200], [800, 1300, 2000], [2000, 2600, 3500], [3500, 4200, null]] },
  { slug: "house-progressive", name: "Look Exclusive progressive", rows, cols, cells: [[0, 1000, 2000], [1500, 2500, 3500], [3500, 4500, null], [null, null, null]] },
  { slug: "premium-single", name: "ZEISS and Essilor single vision", rows, cols, cells: [[0, 2500, 5000], [3000, 5500, 8000], [8000, 10500, null], [14000, null, null]] },
  { slug: "premium-progressive", name: "ZEISS and Essilor progressive", rows, cols, cells: [[0, 4000, 7000], [5000, 9000, null], [12000, null, null], [null, null, null]] },
];

const group = (type, brand, grid, list) => list.map(([slug, name, price, note]) => ({ slug, type, brand, grid, name, price, note }));

const packages = [
  ...group("single-vision", "look-exclusive", "house-single", [
    ["sv-clear", "Clear lens", 800, "Scratch resistant hard coat"],
    ["sv-anti-reflection", "Anti reflection", 1100, "Cuts glare from lights, screens and headlamps"],
    ["sv-blue-cut", "Blue cut", 1400, "Anti reflection, for long screen hours"],
    ["sv-photochromic", "Photochromic", 2200, "Clear indoors, darkens in sunlight"],
    ["sv-blue-cut-photochromic", "Blue cut photochromic", 2700, "Screen filter that also darkens in sunlight"],
    ["sv-anti-fog", "Anti fog", 2900, "Stays clear with a mask, helmet or hot tea"],
  ]),
  ...group("single-vision", "zeiss", "premium-single", [
    ["sv-zeiss-chrome", "DuraVision Chrome UV", 5200, "Anti reflection, easy to clean"],
    ["sv-zeiss-platinum", "DuraVision Platinum UV", 6500, "The hardest ZEISS anti reflection coating"],
    ["sv-zeiss-blueprotect", "DuraVision BlueProtect UV", 7000, "Reflects part of the blue light from screens"],
    ["sv-zeiss-drivesafe", "DriveSafe", 9000, "Less glare from headlamps at night"],
  ]),
  ...group("single-vision", "essilor", "premium-single", [
    ["sv-essilor-easy-pro", "Crizal Easy Pro", 7000, "Anti reflection, resists smudges"],
    ["sv-essilor-prevencia", "Crizal Prevencia", 9200, "Filters blue violet light"],
    ["sv-essilor-rock", "Crizal Rock", 13500, "Most scratch resistant Crizal"],
    ["sv-essilor-eyezen", "Eyezen with Crizal Prevencia", 17000, "Relaxes the eyes during close screen work"],
    ["sv-essilor-transitions", "Transitions Gen 8 with Crizal", 18500, "Darkens fast in sunlight"],
  ]),
  ...group("progressive", "look-exclusive", "house-progressive", [
    ["pg-bifocal", "Bifocal", 1200, "Reading window with a visible line"],
    ["pg-anti-reflection", "Progressive, anti reflection", 2000, "No visible line"],
    ["pg-blue-cut", "Progressive, blue cut", 2900, "No visible line, for screens"],
    ["pg-photochromic", "Progressive, photochromic", 3600, "No visible line, darkens in sunlight"],
  ]),
  ...group("progressive", "zeiss", "premium-progressive", [
    ["pg-zeiss-chrome", "Progressive, DuraVision Chrome UV", 14500, "Anti reflection, easy to clean"],
    ["pg-zeiss-platinum", "Progressive, DuraVision Platinum UV", 16000, "The hardest ZEISS anti reflection coating"],
    ["pg-zeiss-blueprotect", "Progressive, DuraVision BlueProtect UV", 17000, "Reflects part of the blue light from screens"],
  ]),
  ...group("progressive", "essilor", "premium-progressive", [
    ["pg-essilor-liberty", "Varilux Liberty with Crizal Easy Pro", 25000, "Everyday Varilux"],
    ["pg-essilor-comfort", "Varilux Comfort Max with Crizal Easy Pro", 36000, "Wider clear zone, less head movement"],
    ["pg-essilor-comfort-prevencia", "Varilux Comfort Max with Crizal Prevencia", 43000, "Comfort Max with blue violet filter"],
  ]),
  ...group("zero-power", "look-exclusive", null, [["zp-blue-cut", "Zero power blue cut", 900, "Anti reflection, no eye power"]]),
];

export const lensCatalogue = { types, brands, grids, packages };
