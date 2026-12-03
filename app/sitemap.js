import { siteConfig } from "@/lib/site-config";
import { getAllProductSlugs, getBrands, getCategories } from "@/lib/data/catalog";
import { POLICY_SLUGS } from "@/lib/policies";

// Only indexable pages: no cart, checkout, account, search or filtered URLs.
export default async function sitemap() {
  const [slugs, brands, categories] = await Promise.all([getAllProductSlugs(), getBrands(), getCategories()]);
  const url = (p) => `${siteConfig.url}${p}`;
  return [
    "/",
    "/shop",
    "/offers",
    "/about",
    "/contact",
    ...categories.map((c) => `/shop/${c.slug}`),
    ...brands.map((b) => `/brand/${b.slug}`),
    ...POLICY_SLUGS.map((s) => `/policies/${s}`),
    ...slugs.map((s) => `/product/${s}`),
  ].map((p) => ({ url: url(p) }));
}
