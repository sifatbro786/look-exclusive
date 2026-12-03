// Single source for everything client specific.
//
// The reusable parts of this codebase (catalogue, cart, checkout, admin) must
// never hardcode the store's name, contacts or policy numbers. They read them
// from here. In Phase 3 the editable parts (policies, contacts, announcement)
// move to a Settings document in MongoDB that the admin can change; this file
// then only holds the defaults used to seed that document.
//
// Values marked CONFIRM are placeholders for the client to verify before launch.

export const siteConfig = {
  name: "Look Exclusive",
  legalName: "Look Exclusive",
  tagline: "An exclusive eye wear",
  description:
    "Sunglasses, power glasses, mobile phones and accessories from Look Exclusive, Bashundhara City, Dhaka. Cash on delivery across Bangladesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_BD",
  currency: "BDT",

  // Namespaced per client so two stores opened on one browser (or a store
  // copied from another project) never read each other's basket.
  cartStorageKey: "look-exclusive.cart.v1",
  wishlistStorageKey: "look-exclusive.wishlist.v1",

  contact: {
    phone: "01776-874914",
    phoneHref: "tel:+8801776874914",
    whatsapp: "+880 1671-674429",
    whatsappHref: "https://wa.me/8801671674429",
    email: "jahangirlook@gmail.com",
    messengerHref: "https://m.me/Lookeyewearbcity", // CONFIRM page username
    facebookHref: "https://www.facebook.com/Lookeyewearbcity", // CONFIRM
  },

  showroom: {
    mall: "Bashundhara City Shopping Mall",
    unit: { level: "5", block: "C", shop: "08" },
    street: "Panthapath, Dhaka 1215",
    hours: "10 am to 8 pm, closed Tuesday", // CONFIRM with client
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Bashundhara+City+Shopping+Mall+Panthapath+Dhaka",
  },

  // Display copy only. The real delivery charge is always decided by the
  // server at checkout (Phase 3), never by these numbers.
  policies: {
    insideDhakaDelivery: 70, // CONFIRM
    outsideDhakaDelivery: 130, // CONFIRM
    insideDhakaDays: "1 to 2 days",
    outsideDhakaDays: "2 to 4 days",
    exchangeDays: 7, // CONFIRM
    lensFrom: 800, // CONFIRM power lens starting price
    lensReadyDays: "2 to 3 working days", // CONFIRM
    freeDeliveryAbove: 5000, // CONFIRM
  },

  social: {
    followers: "16K",
    recommendPercent: 98,
    reviewCount: 28,
  },

  announcement: "Cash on delivery all over Bangladesh",

  // Flipped on by Phase 3 (orders API) and the SSLCommerz step. While false the
  // checkout says plainly that orders are a preview and online payment is off.
  ordersLive: false,
  onlinePaymentLive: false,
};
