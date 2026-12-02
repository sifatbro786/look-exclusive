import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";

export default function TrustRow() {
  const p = siteConfig.policies;
  const items = [
    { k: "Pay", title: "Cash on delivery", note: "All 64 districts, bKash and Nagad too" },
    { k: "Ship", title: `Inside Dhaka, ${p.insideDhakaDays}`, note: `Outside Dhaka ${p.outsideDhakaDays}` },
    { k: "Swap", title: `${p.exchangeDays} day exchange`, note: "Unworn frames in the original box" },
    { k: "Lens", title: `Power lens from ${formatTaka(p.lensFrom)}`, note: "Type your power or send a photo" },
  ];

  return (
    <section aria-label="Why order from us" className="border-b border-line bg-paper">
      <ul className="mx-auto grid max-w-[1400px] grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <li
            key={it.k}
            className={`px-4 py-5 sm:px-6 sm:py-6 ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${
              i === 2 ? "lg:border-l" : ""
            }`}
          >
            <p className="chart-label text-[10px] text-mint-ink">{it.k}</p>
            <p className="mt-1.5 text-[14.5px] font-semibold leading-snug">{it.title}</p>
            <p className="mt-0.5 text-[12.5px] leading-snug text-muted">{it.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
