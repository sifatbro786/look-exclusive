"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, Minus, MessageCircle, Plus, ShieldCheck, Truck, Banknote, RefreshCw } from "lucide-react";
import Gallery from "./gallery";
import VariantPicker from "./variant-picker";
import PowerLens from "./power-lens";
import WishlistButton from "@/components/ui/wishlist-button";
import { cart } from "@/lib/store/cart-store";
import { defaultSelection, findVariant, variantDisplayName } from "@/lib/store/variants";
import { reconcileSelection } from "@/lib/store/selection";
import { emptyPrescription, lensLineKey, prescriptionFor, prescriptionSummary, serializePrescription, validatePrescription } from "@/lib/store/prescription";
import { lensLabel, packagesFor, quoteLens, resolveLens } from "@/lib/lens/pricing";
import { displayPrice } from "@/lib/catalog/price";
import { formatTaka } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

const MAX_QTY = 10;

/**
 * Gallery + purchase panel. Everything that depends on the chosen variant
 * lives here (photos per colour, price, stock, quantity, lens, add to cart),
 * so the server page can stay a static, cacheable shell.
 *
 * Money shown here is display only; the server recomputes at checkout.
 */
export default function ProductView({ product, badges = [], lensCatalogue = null, frameOnlyNote = "" }) {
  const { variants, variantOptions, imageGroups } = product;

  const [selection, setSelection] = useState(() => defaultSelection(variants));
  const [qty, setQty] = useState(1);
  const [lensType, setLensType] = useState(null); // null = frame only
  const [lensSlug, setLensSlug] = useState(null);
  const [lensStep, setLensStep] = useState("type");
  const [rx, setRx] = useState(emptyPrescription);
  const [showErrors, setShowErrors] = useState(false);
  const [added, setAdded] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);

  const powerRef = useRef(null);
  const ctaRef = useRef(null);

  // No-axis products (accessories) have exactly one variant with empty options.
  const variant = variantOptions.length ? findVariant(variants, selection) : (variants[0] ?? null);
  const stock = Number(variant?.stock) || 0;
  const soldOut = stock <= 0;
  const maxQty = Math.max(1, Math.min(MAX_QTY, stock));
  const quantity = Math.min(qty, maxQty);

  const { price, compareAt, discount, flash } = displayPrice(product, variant);
  const lens = lensSlug ? resolveLens(lensCatalogue, lensSlug) : null;
  const lineRx = prescriptionFor(rx, lensType?.rx);
  const quote = lens ? quoteLens(lens, lineRx) : null;
  // Power off the price list: no online price, so WhatsApp takes the order.
  const askPrice = quote?.status === "quote";
  const unitTotal = price + (quote?.price ?? 0);
  const rxCheck = lensCheck();

  const group = imageGroups.find((g) => g.key === selection.Colour) ?? imageGroups[0];
  const images = group?.images ?? [];

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 5000);
    return () => clearTimeout(t);
  }, [added]);

  // The mobile bar only shows once the real button has scrolled away.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setCtaVisible(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function lensCheck() {
    if (!lensType) return { ok: true, errors: {} };
    if (!lens) return { ok: false, step: "lens", errors: { lens: "Choose a lens" } };
    if (!lineRx) return { ok: true, errors: {} };
    return { step: "power", ...validatePrescription(lineRx, { needsAdd: lensType.rx === "progressive" }) };
  }

  const changeType = (type) => {
    const list = type ? packagesFor(lensCatalogue, type.slug) : [];
    setLensType(type);
    // A type with a single lens has nothing to choose.
    setLensSlug(list.length === 1 ? list[0].slug : null);
    setShowErrors(false);
    setAdded(false);
  };

  const select = (axis, value) => {
    setSelection((cur) => reconcileSelection(variants, cur, axis, value));
    setAdded(false);
  };

  const addToCart = () => {
    if (!variant || soldOut || askPrice) return;
    if (!rxCheck.ok) {
      setShowErrors(true);
      setLensStep(rxCheck.step);
      powerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    cart.add(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        brandName: product.brandName,
        image: images[0]?.url ?? null,
        // options stay exactly the variant's own pairs: they are the stock key.
        options: variant.options,
        sku: variant.sku,
        unitPrice: unitTotal,
        ...(lens
          ? {
              lens: { slug: lens.slug, name: lensLabel(lens, siteConfig.name), price: quote.price, priceStatus: quote.status },
              ...(lineRx ? { prescription: serializePrescription(lineRx) } : {}),
              extraKey: lensLineKey(lens.slug, lineRx),
            }
          : {}),
      },
      quantity,
    );
    setAdded(true);
  };

  const url = `${siteConfig.url}/product/${product.slug}`;
  const chosen = variantDisplayName(variant?.options ?? []);
  // Only a complete typed power is worth pasting; half of one would mislead.
  const powerText = lens && lineRx?.method === "type" && rxCheck.ok ? `\nMy power: ${prescriptionSummary(lineRx)}` : "";
  const message = `Hi, I want to order: ${product.name}${chosen ? ` (${chosen})` : ""}${lens ? ` with ${lensLabel(lens, siteConfig.name)}` : ""}.${powerText}\n${url}`;
  const whatsapp = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(message)}`;

  const stockLabel = soldOut ? "Sold out" : stock <= 5 ? `Only ${stock} left` : "In stock";
  const stockTone = soldOut ? "bg-sale" : stock <= 5 ? "bg-brass" : "bg-brand";

  const warranty = product.phone?.warranty;

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-x-20">
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <Gallery key={group?.key ?? "none"} images={images} name={product.name} art={product.art} />
      </div>

      <div className="min-w-0 space-y-8">
        <header>
          {product.brandName && (
            <Link href={`/brand/${product.brand}`} className="text-[15px] text-ink-2 underline-offset-4 hover:text-ink hover:underline">
              {product.brandName}
            </Link>
          )}
          <h1 className="mt-1.5 text-[34px] font-semibold leading-[1.08] sm:text-[44px]">{product.name}</h1>
          {product.shortDescription && <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-2">{product.shortDescription}</p>}
          {badges.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {badges.map((b) => (
                <li key={b} className="rounded-full bg-mint-200 px-3 py-1 text-[13.5px] font-medium">
                  {b}
                </li>
              ))}
            </ul>
          )}
        </header>

        <div>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="text-[34px] font-semibold tabular-nums">
              {formatTaka(unitTotal)}
              {askPrice && <span className="text-[19px] font-medium text-ink-2"> + lens</span>}
            </p>
            {compareAt && !lens && (
              <s className="text-[19px] text-muted tabular-nums">
                <span className="sr-only">Was </span>
                {formatTaka(compareAt)}
              </s>
            )}
            {discount > 0 && !lens && <span className="rounded-md bg-sale px-2 py-0.5 text-[13.5px] font-semibold text-white">-{discount}%</span>}
          </div>
          {lens ? (
            <p className="mt-1 text-[14.5px] text-ink-2">
              Frame {formatTaka(price)} + {lens.name} {askPrice ? "(ask us for the price)" : `${quote.status === "estimate" ? "from " : ""}${formatTaka(quote.price)}`}
            </p>
          ) : (
            flash && <p className="mt-1 text-[14.5px] font-medium text-sale">Flash sale price</p>
          )}
          <p className="mt-3 flex items-center gap-2 text-[15px]" aria-live="polite">
            <span className={`size-2.5 rounded-full ${stockTone}`} aria-hidden />
            {stockLabel}
            {variant?.sku && <span className="text-muted">· SKU {variant.sku}</span>}
          </p>
        </div>

        {variantOptions.length > 0 && <VariantPicker variantOptions={variantOptions} variants={variants} selection={selection} onSelect={select} />}

        {warranty && (
          <div className={`flex gap-3.5 rounded-2xl px-5 py-4 ${warranty === "official" ? "bg-mint-100" : "bg-surface"}`}>
            <ShieldCheck className="mt-0.5 size-6 shrink-0 text-brand" strokeWidth={1.5} />
            <div>
              <p className="text-[15.5px] font-semibold">{warranty === "official" ? "Official warranty" : "Unofficial set"}</p>
              <p className="text-[15px] text-ink-2">{product.phone.warrantyNote}</p>
            </div>
          </div>
        )}

        {lensCatalogue && (
          <PowerLens
            ref={powerRef}
            catalogue={lensCatalogue}
            type={lensType}
            onType={changeType}
            lens={lens}
            onLens={(slug) => {
              setLensSlug(slug);
              setShowErrors(false);
              setAdded(false);
            }}
            step={lensStep}
            onStep={setLensStep}
            quote={quote}
            rx={rx}
            onRx={(next) => {
              setRx(next);
              setAdded(false);
            }}
            errors={showErrors ? rxCheck.errors : {}}
            frameOnlyNote={frameOnlyNote}
          />
        )}

        <div ref={ctaRef} className="space-y-3">
          <div className="flex items-stretch gap-3">
            <div className="flex items-center rounded-full border border-line bg-white" role="group" aria-label="Quantity">
              <button
                type="button"
                onClick={() => setQty(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="grid size-12 place-items-center rounded-full transition-colors hover:bg-surface disabled:opacity-35"
              >
                <Minus className="size-4" strokeWidth={2} />
              </button>
              <span className="w-8 text-center text-[16px] font-medium tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQty(Math.min(maxQty, quantity + 1))}
                disabled={quantity >= maxQty || soldOut}
                aria-label="Increase quantity"
                className="grid size-12 place-items-center rounded-full transition-colors hover:bg-surface disabled:opacity-35"
              >
                <Plus className="size-4" strokeWidth={2} />
              </button>
            </div>
            <button
              type="button"
              onClick={addToCart}
              disabled={soldOut || askPrice}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-forest px-6 text-[16px] font-semibold text-ivory transition-colors hover:bg-forest-2 disabled:cursor-not-allowed disabled:bg-surface-2 disabled:text-muted"
            >
              {soldOut ? "Sold out" : askPrice ? "Lens price on request" : added ? (
                <>
                  <Check className="size-5" strokeWidth={2.5} /> Added to cart
                </>
              ) : (
                `Add to cart · ${formatTaka(unitTotal * quantity)}`
              )}
            </button>
          </div>

          {added && (
            <p className="rounded-xl bg-mint-100 px-4 py-3 text-[15px]" role="status">
              {quantity} × {product.name} added.{" "}
              <Link href="/cart" className="font-medium underline underline-offset-4">
                View cart
              </Link>
            </p>
          )}
          {showErrors && !rxCheck.ok && (
            <p className="text-[14.5px] text-sale" role="alert">
              {rxCheck.step === "lens" ? "Choose a lens above, or select Frame only." : "Some eye power details are missing above."}
            </p>
          )}

          <div className="flex gap-3">
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full border text-[15.5px] font-medium transition-colors ${
              askPrice ? "border-forest bg-forest text-ivory hover:bg-forest-2" : "border-ink/20 bg-white hover:border-ink"
            }`}
          >
            <MessageCircle className="size-5" strokeWidth={1.75} /> {askPrice ? "Ask the price on WhatsApp" : "Order on WhatsApp"}
          </a>
          <WishlistButton id={product.id} name={product.name} labelled />
          </div>
        </div>

        <ul className="grid gap-4 border-t border-line pt-7 sm:grid-cols-2">
          {[
            [Banknote, "Cash on delivery", "Pay when it arrives."],
            [Truck, `Dhaka ${siteConfig.policies.insideDhakaDays}`, `Outside Dhaka ${siteConfig.policies.outsideDhakaDays}.`],
            [RefreshCw, "Easy exchange", `Within ${siteConfig.policies.exchangeDays} days.`],
            [ShieldCheck, "Real showroom", `${siteConfig.showroom.mall}, Level ${siteConfig.showroom.unit.level}.`],
          ].map(([Icon, title, note]) => (
            <li key={title} className="flex gap-3.5">
              <Icon className="mt-0.5 size-6 shrink-0 text-brand" strokeWidth={1.5} />
              <div>
                <p className="text-[15.5px] font-medium">{title}</p>
                <p className="text-[14.5px] text-ink-2">{note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Phone only: keeps price and the button in reach after the real one scrolls off. */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur transition-transform duration-300 lg:hidden ${
          ctaVisible ? "translate-y-full" : "translate-y-0"
        }`}
        aria-hidden={ctaVisible}
        inert={ctaVisible ? true : undefined}
      >
        <div className="mx-auto flex max-w-xl items-center gap-4">
          <div className="min-w-0">
            <p className="truncate text-[14px] text-ink-2">{product.name}</p>
            <p className="text-[18px] font-semibold tabular-nums">{formatTaka(unitTotal * quantity)}</p>
          </div>
          <button
            type="button"
            onClick={addToCart}
            disabled={soldOut || askPrice}
            className="ml-auto h-12 shrink-0 rounded-full bg-forest px-7 text-[15.5px] font-semibold text-ivory disabled:bg-surface-2 disabled:text-muted"
          >
            {soldOut ? "Sold out" : askPrice ? "Price on request" : added ? "Added" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
