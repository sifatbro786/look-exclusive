import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import ProductView from "@/components/product/product-view";
import ProductDetails from "@/components/product/product-details";
import JsonLd from "@/components/product/json-ld";
import SectionTitle from "@/components/ui/section-title";
import ProductGrid from "@/components/ui/product-grid";
import { getAllProductSlugs, getCategories, getLensCatalogue, getProductBySlug, getRelatedProducts } from "@/lib/data/catalog";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/catalog/seo";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  if (!p) return {};
  const image = p.imageGroups?.[0]?.images?.[0]?.url;
  return {
    title: p.brandName ? `${p.name} by ${p.brandName}` : p.name,
    description: p.shortDescription,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { type: "website", title: p.name, description: p.shortDescription, ...(image ? { images: [{ url: image }] } : {}) },
  };
}

function badgesFor(p) {
  const out = [];
  if (p.tags?.includes("new")) out.push("New");
  if (p.tags?.includes("bestseller")) out.push("Best seller");
  if (p.attributes?.lens?.includes("polarized")) out.push("Polarized");
  if (p.phone?.network === "5G") out.push("5G");
  if (p.lensEligible) out.push("Power lens ready");
  return out;
}

async function ProductContent({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [related, categories, lensCatalogue] = await Promise.all([
    getRelatedProducts(slug, 4),
    getCategories(),
    product.lensEligible ? getLensCatalogue() : null,
  ]);
  const category = categories.find((c) => c.slug === product.category);
  const crumbs = [
    { name: "Shop", path: "/shop" },
    ...(category ? [{ name: category.shortName ?? category.name, path: `/shop/${category.slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ];

  return (
    <>
      <JsonLd data={productJsonLd(product)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, ...crumbs])} />

      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-[14.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          Home
        </Link>
        {crumbs.map((c, i) => (
          <span key={c.path} className="flex items-center gap-1">
            <ChevronRight className="size-3.5" strokeWidth={2} />
            {i < crumbs.length - 1 ? (
              <Link href={c.path} className="hover:text-ink">
                {c.name}
              </Link>
            ) : (
              <span className="text-ink">{c.name}</span>
            )}
          </span>
        ))}
      </nav>

      <ProductView
        product={product}
        badges={badgesFor(product)}
        lensCatalogue={lensCatalogue}
        frameOnlyNote="The frame with plain display lenses, no power."
      />

      <div className="mt-24 sm:mt-32">
        <ProductDetails product={product} />
      </div>

      {related.length > 0 && (
        <section className="mt-24 sm:mt-32">
          <SectionTitle title="You may also like" href={category ? `/shop/${category.slug}` : "/shop"} linkLabel="See all" />
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
}

function ProductSkeleton() {
  return (
    <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]" aria-busy="true">
      <div className="aspect-[4/3] rounded-[var(--radius-panel)] bg-surface" />
      <div className="space-y-4">
        <div className="h-5 w-24 rounded bg-surface" />
        <div className="h-12 w-3/4 rounded bg-surface" />
        <div className="h-8 w-40 rounded bg-surface" />
        <div className="h-40 rounded-2xl bg-surface" />
      </div>
    </div>
  );
}

// params is read inside <Suspense> so the shell prerenders; every product is
// also listed in generateStaticParams, so each page is prerendered at build.
export default function ProductPage({ params }) {
  return (
    <div className="mx-auto max-w-[1520px] px-4 pb-8 pt-5 sm:px-8 sm:pt-8 lg:px-10">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}
