import { Phone } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function AnnouncementBar() {
  const { contact } = siteConfig;
  return (
    <div className="bg-mint-200 text-[12.5px] text-ink">
      <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6">
        <a href={contact.phoneHref} className="hidden items-center gap-1.5 hover:underline sm:flex">
          <Phone className="size-3.5" strokeWidth={1.75} /> {contact.phone}
        </a>
        <p className="truncate font-medium">{siteConfig.announcement}</p>
        <Link href="/track-order" className="hidden shrink-0 hover:underline sm:block">
          Track your order
        </Link>
      </div>
    </div>
  );
}
