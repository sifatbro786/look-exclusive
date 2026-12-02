import { siteConfig } from "@/lib/site-config";

export default function AnnouncementBar() {
  return (
    <div className="bg-mint text-ink">
      <p className="mx-auto max-w-[1400px] truncate px-4 py-2 text-center text-[12px] font-medium tracking-wide sm:px-6">
        {siteConfig.announcement}
      </p>
    </div>
  );
}
