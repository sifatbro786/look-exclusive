import { Suspense } from "react";
import { notFound } from "next/navigation";
import Catalogue from "@/components/catalog/catalogue";
import CatalogueSkeleton from "@/components/catalog/catalogue-skeleton";
import { getCategories } from "@/lib/data/catalog";

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const c = (await getCategories()).find((x) => x.slug === category);
  // Filtered and paged URLs all canonicalise to the plain category page.
  return c ? { title: c.name, description: c.blurb, alternates: { canonical: `/shop/${c.slug}` } } : {};
}

async function CategoryCatalogue({ params, searchParams }) {
  const { category } = await params;
  const c = (await getCategories()).find((x) => x.slug === category);
  if (!c) notFound();
  return (
    <Catalogue
      basePath={`/shop/${c.slug}`}
      searchParams={searchParams}
      fixed={{ category: [c.slug] }}
      currentCategory={c.slug}
      title={c.name}
      blurb={c.blurb}
      crumbs={[{ label: "Shop", href: "/shop" }, { label: c.shortName ?? c.name }]}
    />
  );
}

// params and searchParams are read inside <Suspense> so the static shell
// (header, skeleton) prerenders and the listing streams in per URL.
export default function CategoryPage({ params, searchParams }) {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <CategoryCatalogue params={params} searchParams={searchParams} />
    </Suspense>
  );
}
