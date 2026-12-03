// schema.org JSON-LD for the product page. No rating fields: they must come
// from real customer reviews, and there are none yet.

import { siteConfig } from "@/lib/site-config";
import { displayPrice } from "@/lib/catalog/price";

const abs = (path) => new URL(path, siteConfig.url).toString();

export function productJsonLd(product) {
  const prices = product.variants.map((v) => displayPrice(product, v).price);
  const inStock = product.variants.some((v) => (Number(v.stock) || 0) > 0);
  const availability = `https://schema.org/${inStock ? "InStock" : "OutOfStock"}`;
  const url = abs(`/product/${product.slug}`);
  const low = Math.min(...prices);
  const high = Math.max(...prices);

  const offers =
    low === high
      ? { "@type": "Offer", url, priceCurrency: siteConfig.currency, price: low, availability }
      : { "@type": "AggregateOffer", url, priceCurrency: siteConfig.currency, lowPrice: low, highPrice: high, offerCount: product.variants.length, availability };

  const images = product.imageGroups.flatMap((g) => g.images.map((i) => abs(i.url)));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    sku: product.variants[0]?.sku,
    ...(images.length ? { image: images } : {}),
    ...(product.brandName ? { brand: { "@type": "Brand", name: product.brandName } } : {}),
    offers,
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}
