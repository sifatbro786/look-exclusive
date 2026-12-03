import { Suspense } from "react";
import { notFound } from "next/navigation";
import Catalogue from "@/components/catalog/catalogue";
import CatalogueSkeleton from "@/components/catalog/catalogue-skeleton";
import { getBrands } from "@/lib/data/catalog";

export async function generateStaticParams() {
  const brands = await getBrands();
  return brands.filter((b) => b.count > 0).map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const b = (await getBrands()).find((x) => x.slug === slug);
  return b ? { title: `${b.name} eyewear and more`, description: `Shop ${b.name} at Look Exclusive, Bashundhara City, Dhaka.`, alternates: { canonical: `/brand/${b.slug}` } } : {};
}

async function BrandCatalogue({ params, searchParams }) {
  const { slug } = await params;
  const b = (await getBrands()).find((x) => x.slug === slug);
  if (!b) notFound();
  return (
    <Catalogue
      basePath={`/brand/${b.slug}`}
      searchParams={searchParams}
      fixed={{ brand: [b.slug] }}
      title={b.name}
      blurb={`Everything we stock from ${b.name}.`}
      crumbs={[{ label: "Shop", href: "/shop" }, { label: b.name }]}
    />
  );
}

export default function BrandPage({ params, searchParams }) {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <BrandCatalogue params={params} searchParams={searchParams} />
    </Suspense>
  );
}
