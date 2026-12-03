import Link from "next/link";

// Shortcuts for the most common searches. Admin managed in Phase 4.
const LINKS = [
  { href: "/shop/sunglasses?gender=men", label: "Men's sunglasses" },
  { href: "/shop/sunglasses?gender=women", label: "Women's sunglasses" },
  { href: "/shop/sunglasses?lens=polarized", label: "Polarized" },
  { href: "/shop?shape=rimless", label: "Rimless" },
  { href: "/shop/power-glasses", label: "Power glasses" },
  { href: "/shop/phones", label: "Phones" },
  { href: "/offers", label: "Offers" },
];

export default function QuickLinks() {
  return (
    <nav aria-label="Popular" className="no-scrollbar -mx-4 overflow-x-auto overflow-y-hidden px-4 sm:mx-0 sm:px-0">
      <ul className="flex gap-2 sm:flex-wrap">
        {LINKS.map((l) => (
          <li key={l.href} className="shrink-0">
            <Link
              href={l.href}
              className="block rounded-full border border-line px-4 py-2 text-[15px] text-ink-2 transition-colors hover:border-ink hover:text-ink"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
