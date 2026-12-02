// Homepage hero banners. Phase 4 moves these to a Banner collection the client
// manages from the admin (upload, order, schedule, on/off).
//
// Two kinds:
// - "image": a finished banner designed by the client (text baked into the
//   picture). Upload size 1920 x 720 (8:3). Optional mobileImage 1080 x 1080;
//   when every image banner has one, phones show the square versions.
// - "split": a product photo plus headline and button rendered by the site, so
//   the client can make a banner without a designer. Text is real HTML, so it
//   stays sharp and searchable.
//
// startsAt / endsAt are optional; Phase 3 filters on them server side.

export const banners = [
  {
    id: "bn-001",
    type: "image",
    image: { url: "/images/banners/timeless-original.jpg", width: 1920, height: 720 },
    alt: "Timeless style, true original. Ray-Ban and Moscot sunglasses at Look Exclusive",
    href: "/shop/sunglasses",
  },
  {
    id: "bn-002",
    type: "split",
    tone: "#ebe8e1",
    kicker: "New this week",
    title: "Rimless, light as air.",
    subtitle: "Gradient lenses with metal bridges, from ৳ 2,950.",
    cta: "Shop rimless",
    href: "/shop?shape=rimless",
    image: { url: "/images/editorial/model-rimless-olive.jpg", width: 1200, height: 1277 },
    alt: "Model wearing olive gradient rimless sunglasses",
  },
  {
    id: "bn-003",
    type: "split",
    tone: "#e4ebee",
    kicker: "Phones",
    title: "Galaxy A series, with official warranty.",
    subtitle: "Cash on delivery across Bangladesh.",
    cta: "Shop phones",
    href: "/shop/phones",
    image: { url: "/images/products/ph-a26-white.jpg", width: 1024, height: 768 },
    alt: "Samsung Galaxy A26 in white",
  },
];
