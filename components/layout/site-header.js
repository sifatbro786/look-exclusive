import Link from "next/link";
import Image from "next/image";
import { Search, User, Heart } from "lucide-react";
import { mainNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import HeaderNav from "./header-nav";
import CartButton from "./cart-button";
import MobileMenu from "./mobile-menu";

const iconLink =
  "grid size-10 place-items-center text-paper/85 transition-colors hover:text-mint";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink text-paper">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-2 px-3 sm:px-6">
        <MobileMenu items={mainNav} />

        <Link href="/" className="mr-auto flex shrink-0 items-center lg:mr-8" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/images/brand/logo-on-dark.png"
            alt={siteConfig.name}
            width={720}
            height={353}
            preload
            className="h-9 w-auto sm:h-10"
          />
        </Link>

        <HeaderNav items={mainNav} />

        <div className="ml-auto flex items-center">
          <Link href="/search" className={iconLink} aria-label="Search">
            <Search className="size-[19px]" strokeWidth={1.75} />
          </Link>
          <Link href="/account" className={`${iconLink} hidden sm:grid`} aria-label="Account">
            <User className="size-[19px]" strokeWidth={1.75} />
          </Link>
          <Link href="/wishlist" className={`${iconLink} hidden sm:grid`} aria-label="Wishlist">
            <Heart className="size-[19px]" strokeWidth={1.75} />
          </Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
