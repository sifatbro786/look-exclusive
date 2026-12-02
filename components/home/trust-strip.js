import { Banknote, Truck, RefreshCw, Glasses } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";

export default function TrustStrip() {
  const p = siteConfig.policies;
  const items = [
    { icon: Banknote, title: "Cash on delivery", note: "All over Bangladesh" },
    { icon: Truck, title: "Fast delivery", note: `Inside Dhaka ${p.insideDhakaDays}` },
    { icon: RefreshCw, title: "Easy exchange", note: `Within ${p.exchangeDays} days` },
    { icon: Glasses, title: "Power lenses", note: `From ${formatTaka(p.lensFrom)}` },
  ];

  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line lg:grid-cols-4">
      {items.map(({ icon: Icon, title, note }) => (
        <li key={title} className="flex items-center gap-3 bg-white px-4 py-4 sm:px-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-mint-200">
            <Icon className="size-[18px]" strokeWidth={1.75} />
          </span>
          <span>
            <span className="block text-[14px] font-medium leading-tight">{title}</span>
            <span className="block text-[12.5px] text-muted">{note}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
