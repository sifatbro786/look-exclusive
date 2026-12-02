import Link from "next/link";
import Image from "next/image";
import Price from "@/components/ui/price";
import AccessoryArt from "@/components/ui/accessory-art";
import { formatTaka } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

/**
 * Catalogue card. Takes the view model from lib/catalog/view.js (toCard), never
 * a raw product, so the raw shape can change without touching every grid.
 *
 * Image ratio is 4:3: eyewear is a landscape object and the client's own
 * photography is shot that way, so the frame is never cropped to a sliver.
 */
export default function ProductCard({ product, sizes = "(min-width:1024px) 25vw, (min-width:640px) 45vw, 75vw", flashPrice }) {
  const { href, name, brandName, image, hoverImage, art, price, compareAtPrice, discount, swatches, meta, badges, inStock, lensEligible } = product;
  const shownPrice = flashPrice ?? price;
  const shownCompare = flashPrice ? Math.max(price, compareAtPrice ?? 0) : compareAtPrice;

  return (
    <article className="group relative">
      <Link href={href} className="block" aria-label={`${brandName} ${name}`}>
        <div className="relative aspect-[4/3] overflow-hidden border border-line bg-card">
          {image ? (
            <>
              <Image
                src={image.url}
                alt={image.alt ?? name}
                fill
                sizes={sizes}
                className={`object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-lens)] group-hover:scale-[1.03] ${
                  hoverImage ? "group-hover:opacity-0" : ""
                }`}
              />
              {hoverImage && (
                <Image
                  src={hoverImage.url}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover opacity-0 transition-opacity duration-700 ease-[var(--ease-lens)] group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="paper-grain absolute inset-0 grid place-items-center bg-paper-2 text-ink/70">
              <AccessoryArt art={art} className="size-[58%] transition-transform duration-700 group-hover:scale-105" />
              <span className="chart-label absolute bottom-2.5 left-3 text-[9px] text-muted">Sketch, photo soon</span>
            </div>
          )}

          {badges.length > 0 && (
            <ul className="absolute left-2.5 top-2.5 flex flex-wrap gap-1">
              {badges.slice(0, 2).map((b) => (
                <li key={b} className="bg-paper/95 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink">
                  {b}
                </li>
              ))}
            </ul>
          )}
          {(flashPrice || discount > 0) && inStock && (
            <span className="absolute right-2.5 top-2.5 bg-signal px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-paper">
              {flashPrice ? "Flash" : `${discount}% off`}
            </span>
          )}
          {!inStock && (
            <span className="absolute inset-x-0 bottom-0 bg-ink/85 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-paper">
              Sold out
            </span>
          )}
        </div>

        <div className="pt-3">
          <div className="flex items-center justify-between gap-3">
            <p className="chart-label truncate text-[10px] text-muted">{brandName}</p>
            {swatches.length > 1 && (
              <ul className="flex shrink-0 items-center gap-1" aria-label={`${swatches.length} colours`}>
                {swatches.slice(0, 4).map((s) => (
                  <li
                    key={s.value}
                    title={s.value}
                    className="size-2.5 rounded-full ring-1 ring-ink/20"
                    style={{ backgroundColor: s.swatch }}
                  />
                ))}
              </ul>
            )}
          </div>
          <h3 className="mt-1 text-[15px] font-semibold leading-snug [font-stretch:105%] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {name}
          </h3>
          {meta && <p className="mt-0.5 truncate font-mono text-[11.5px] text-muted">{meta}</p>}
          <Price price={shownPrice} compareAtPrice={shownCompare} className="mt-2" />
          {lensEligible && (
            <p className="mt-1 text-[12px] text-mint-ink">+ your power lens from {formatTaka(siteConfig.policies.lensFrom)}</p>
          )}
        </div>
      </Link>
    </article>
  );
}
