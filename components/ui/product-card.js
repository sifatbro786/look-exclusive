import Link from "next/link";
import Image from "next/image";
import Price from "@/components/ui/price";
import AccessoryArt from "@/components/ui/accessory-art";
import WishlistButton from "@/components/ui/wishlist-button";

/**
 * Catalogue card. Takes the view model from lib/catalog/view.js (toCard), never
 * a raw product, so the stored shape can change without touching every grid.
 *
 * Image ratio is 4:3 because eyewear is a wide object and the client's photos
 * are shot that way; a square or portrait tile would crop the temples.
 */
export default function ProductCard({ product, flashPrice, sizes = "(min-width:1024px) 23vw, (min-width:640px) 45vw, 70vw" }) {
  const { href, name, brandName, image, hoverImage, art, price, compareAtPrice, discount, swatches, meta, badges, inStock } = product;
  const shownPrice = flashPrice ?? price;
  const shownCompare = flashPrice ? Math.max(price, compareAtPrice ?? 0) : compareAtPrice;
  const off = flashPrice ? Math.round(((shownCompare - flashPrice) / shownCompare) * 100) : discount;

  return (
    <article className="group relative">
      <Link href={href} className="block">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-card)] bg-surface">
          {image ? (
            <>
              <Image
                src={image.url}
                alt={image.alt ?? name}
                fill
                sizes={sizes}
                className={`object-cover transition duration-500 ease-[var(--ease-out-soft)] group-hover:scale-[1.03] ${
                  hoverImage ? "group-hover:opacity-0" : ""
                } ${inStock ? "" : "opacity-60"}`}
              />
              {hoverImage && (
                <Image
                  src={hoverImage.url}
                  alt=""
                  fill
                  sizes={sizes}
                  className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center text-ink/60">
              <AccessoryArt art={art} className="size-1/2 transition-transform duration-500 group-hover:scale-105" />
            </div>
          )}

          <div className="absolute left-2.5 top-2.5 flex items-start gap-2">
            <ul className="flex flex-wrap gap-1">
              {badges.slice(0, 2).map((b) => (
                <li key={b} className="rounded-md bg-white px-1.5 py-0.5 text-[11px] font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          {off > 0 && inStock && (
            <span className="absolute bottom-2.5 left-2.5 rounded-md bg-sale px-1.5 py-0.5 text-[11px] font-semibold text-white">-{off}%</span>
          )}
          {!inStock && (
            <span className="absolute bottom-2.5 left-2.5 rounded-md bg-ink px-2 py-0.5 text-[11px] font-medium text-white">Sold out</span>
          )}
        </div>

        <div className="px-0.5 pt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[13.5px] text-muted">{brandName}</p>
            {swatches.length > 1 && (
              <ul className="flex shrink-0 items-center gap-1" aria-label={`${swatches.length} colours`}>
                {swatches.slice(0, 4).map((s) => (
                  <li
                    key={s.value}
                    title={s.value}
                    className="size-3 rounded-full ring-1 ring-black/10"
                    style={{ backgroundColor: s.swatch }}
                  />
                ))}
              </ul>
            )}
          </div>
          <h3 className="mt-0.5 line-clamp-1 text-[16px] font-medium">{name}</h3>
          {meta && <p className="mt-0.5 truncate text-[13.5px] text-muted">{meta}</p>}
          <Price price={shownPrice} compareAtPrice={shownCompare} className="mt-2" />
        </div>
      </Link>
      {/* Sibling of the link, not a child: a button inside an anchor is invalid and the click would navigate. */}
      <WishlistButton id={product.id} name={name} className="absolute right-2.5 top-2.5" />
    </article>
  );
}
