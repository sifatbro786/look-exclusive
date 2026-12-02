"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function HeaderNav({ items }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-7">
        {items.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-2 text-[13.5px] font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-mint after:transition-transform after:duration-300 after:ease-[var(--ease-lens)] ${
                  active
                    ? "text-mint after:scale-x-100"
                    : "text-paper/80 after:scale-x-0 hover:text-paper hover:after:scale-x-100"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
