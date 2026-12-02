// Main storefront navigation. Category routes are /shop/[category]; the admin
// will own this list in Phase 4 (same idea as Footpath's navbar API).

export const mainNav = [
  { href: "/shop/sunglasses", label: "Sunglasses" },
  { href: "/shop/power-glasses", label: "Power Glasses" },
  { href: "/shop/phones", label: "Phones" },
  { href: "/shop/accessories", label: "Accessories" },
  { href: "/offers", label: "Offers" },
];

export const helpNav = [
  { href: "/track-order", label: "Track your order" },
  { href: "/policies/delivery", label: "Delivery" },
  { href: "/policies/returns", label: "Returns and exchange" },
  { href: "/policies/warranty", label: "Warranty" },
  { href: "/contact", label: "Contact" },
];

export const legalNav = [
  { href: "/policies/privacy", label: "Privacy" },
  { href: "/policies/terms", label: "Terms" },
];
