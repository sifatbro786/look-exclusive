import Link from "next/link";
import Image from "next/image";
import { Search, User, Heart } from "lucide-react";
import { mainNav } from "@/lib/navigation";
import { siteConfig } from "@/lib/site-config";
import HeaderNav from "./header-nav";
import CartButton from "./cart-button";
import MobileMenu from "./mobile-menu";

const iconLink = "grid size-10 place-items-center rounded-full text-ink transition-colors hover:bg-surface";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85">
      <div className="mx-auto flex h-[76px] max-w-[1520px] items-center gap-2 px-3 sm:px-8 lg:px-10">
        <MobileMenu items={mainNav} />

        <Link href="/" className="mr-auto shrink-0 lg:mr-10" aria-label={`${siteConfig.name} home`}>
          <Image
            src="/images/brand/logo-on-light.png"
            alt={siteConfig.name}
            width={720}
            height={353}
            preload
            className="h-11 w-auto"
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
