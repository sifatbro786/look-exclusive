// Seed taxonomy. Phase 1 reads it directly; Phase 3 inserts it into MongoDB
// (Category, Brand collections) and the admin owns it from then on.

export const categories = [
  {
    slug: "sunglasses",
    name: "Sunglasses",
    blurb: "UV400 and polarized shades, from classic wayfarers to rimless.",
    image: "/images/editorial/counter-still.jpg",
    kind: "eyewear",
  },
  {
    slug: "power-glasses",
    name: "Power Glasses",
    blurb: "Frames fitted with your own eye power. Clear, blue cut or photochromic.",
    image: "/images/products/eg-tedbaker-tortoise.jpg",
    kind: "eyewear",
  },
  {
    slug: "phones",
    name: "Mobile Phones",
    shortName: "Phones",
    blurb: "Samsung and more, with the warranty type written on every listing.",
    image: "/images/products/ph-a26-white.jpg",
    kind: "phone",
  },
  {
    slug: "accessories",
    name: "Accessories",
    blurb: "Chargers, cables, earbuds, cases and lens care.",
    image: null,
    kind: "accessory",
  },
];

export const brands = [
  { slug: "ray-ban", name: "Ray-Ban" },
  { slug: "prada", name: "Prada" },
  { slug: "ferrari", name: "Scuderia Ferrari" },
  { slug: "chopard", name: "Chopard" },
  { slug: "tom-ford", name: "Tom Ford" },
  { slug: "ted-baker", name: "Ted Baker" },
  { slug: "police", name: "Police" },
  { slug: "dior", name: "Dior" },
  { slug: "falcon", name: "Falcon" },
  { slug: "action", name: "Action" },
  { slug: "look-exclusive", name: "Look Exclusive" },
  { slug: "samsung", name: "Samsung" },
  { slug: "lx-essentials", name: "LX Essentials" },
];

// Frame shapes double as a filter facet and a homepage entry point.
export const frameShapes = [
  { slug: "wayfarer", name: "Wayfarer" },
  { slug: "square", name: "Square" },
  { slug: "round", name: "Round" },
  { slug: "rimless", name: "Rimless" },
  { slug: "cat-eye", name: "Cat eye" },
  { slug: "geometric", name: "Geometric" },
  { slug: "oval", name: "Oval" },
  { slug: "rectangle", name: "Rectangle" },
];

export const lensTypes = {
  uv400: { name: "UV400", note: "Blocks UVA and UVB up to 400 nm" },
  polarized: { name: "Polarized", note: "Cuts glare off roads, water and glass" },
  gradient: { name: "Gradient", note: "Dark at the top, lighter below" },
  "blue-cut": { name: "Blue cut", note: "Filters screen blue light" },
};

// Lens upgrades offered on power glasses. Prices are display copy for Phase 1;
// the server prices them in Phase 3.
export const powerLensOptions = [
  { slug: "clear", name: "Clear lens", price: 800, note: "Anti glare coated" },
  { slug: "blue-cut", name: "Blue cut", price: 1400, note: "For long screen hours" },
  { slug: "photochromic", name: "Photochromic", price: 2200, note: "Darkens in sunlight" },
];
