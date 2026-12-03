import { Star } from "lucide-react";
import { formatFrameSize, formatTaka } from "@/lib/format";
import { lensTypes } from "@/data/seed/taxonomy";
import { siteConfig } from "@/lib/site-config";

const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** Spec rows by product kind. Only rows that have a value are shown. */
function specRows(product) {
  const a = product.attributes ?? {};
  const ph = product.phone;
  const rows = [["Brand", product.brandName]];

  if (ph) {
    rows.push(["Display", ph.display], ["Battery", ph.battery], ["Camera", ph.camera], ["Network", ph.network]);
    rows.push(["Warranty", ph.warranty === "official" ? `Official. ${ph.warrantyNote}` : `Unofficial. ${ph.warrantyNote}`]);
  } else if (product.category === "accessories") {
    const compat = product.shortDescription?.replace(/^Compatible with:\s*/i, "").replace(/\.$/, "");
    rows.push(["Compatible with", compat]);
  } else {
    rows.push(
      ["Frame shape", cap(a.frameShape?.replace(/-/g, " "))],
      ["Frame material", a.frameMaterial],
      ["Lens", a.lens?.length ? a.lens.map((l) => lensTypes[l]?.name ?? l).join(", ") : product.lensEligible ? "Your own power, chosen above" : null],
      ["Lens colour", a.lensColour],
      ["Frame size", a.size ? `${formatFrameSize(a.size)} mm` : null],
      ["For", product.gender === "unisex" ? "Men and women" : cap(product.gender)],
    );
  }
  return rows.filter(([, v]) => v);
}

export default function ProductDetails({ product }) {
  const rows = specRows(product);
  const p = siteConfig.policies;
  const { social, contact } = siteConfig;

  return (
    <div className="space-y-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <section aria-labelledby="specs-title">
          <h2 id="specs-title" className="text-[28px] font-semibold sm:text-[32px]">
            Details
          </h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[9rem_1fr] gap-4 py-3.5 text-[15.5px] sm:grid-cols-[11rem_1fr]">
                <dt className="text-ink-2">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          {product.attributes?.size && (
            <p className="mt-4 text-[14.5px] text-ink-2">
              Frame size reads lens width □ bridge, then temple length, all in millimetres. It is printed on the inside of the temple.
            </p>
          )}
        </section>

        <section aria-labelledby="delivery-title">
          <h2 id="delivery-title" className="text-[28px] font-semibold sm:text-[32px]">
            Delivery and exchange
          </h2>
          <ul className="mt-6 space-y-4 text-[15.5px] text-ink-2">
            <li>
              <span className="font-medium text-ink">Inside Dhaka:</span> {formatTaka(p.insideDhakaDelivery)}, usually {p.insideDhakaDays}.
            </li>
            <li>
              <span className="font-medium text-ink">Outside Dhaka:</span> {formatTaka(p.outsideDhakaDelivery)}, usually {p.outsideDhakaDays}.
            </li>
            <li>
              <span className="font-medium text-ink">Payment:</span> cash on delivery anywhere in Bangladesh, or bKash, Nagad, Rocket and cards online.
            </li>
            <li>
              <span className="font-medium text-ink">Exchange:</span> within {p.exchangeDays} days if unworn and in the original box. Power glasses fitted with your lens can be exchanged only for a fitting fault.
            </li>
            <li>
              <span className="font-medium text-ink">Try first:</span> {siteConfig.showroom.mall}, Level {siteConfig.showroom.unit.level}, Block {siteConfig.showroom.unit.block}, Shop {siteConfig.showroom.unit.shop}.
            </li>
          </ul>
          <p className="mt-5 text-[14.5px] text-muted">The exact delivery charge is shown at checkout before you confirm.</p>
        </section>
      </div>

      {/* No invented reviews. Only the real Facebook numbers until customers post here. */}
      <section aria-labelledby="reviews-title" className="rounded-[var(--radius-panel)] bg-surface px-6 py-10 sm:px-12 sm:py-12">
        <h2 id="reviews-title" className="text-[28px] font-semibold sm:text-[32px]">
          Reviews
        </h2>
        <p className="mt-3 max-w-xl text-[16px] text-ink-2">No reviews on this product yet. Reviews from customers will appear here.</p>
        <a
          href={contact.facebookHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-[15.5px] transition-shadow hover:shadow-sm"
        >
          <Star className="size-5 text-brass" strokeWidth={1.75} fill="currentColor" />
          <span>
            <span className="font-semibold">{social.recommendPercent}% recommend Look Exclusive</span>
            <span className="block text-[14.5px] text-muted">
              {social.reviewCount} reviews on Facebook ·{" "}
              read them
            </span>
          </span>
        </a>
      </section>
    </div>
  );
}
