import { Suspense } from "react";
import Catalogue from "@/components/catalog/catalogue";
import CatalogueSkeleton from "@/components/catalog/catalogue-skeleton";
import { TAGS, parseQuery } from "@/lib/catalog/query";

export const metadata = {
  title: "Shop all",
  description: "Sunglasses, power glasses, phones and accessories from Look Exclusive. Cash on delivery across Bangladesh.",
  alternates: { canonical: "/shop" },
};

// /shop?tag=new and ?tag=bestseller are the homepage "New in" and "Best
// sellers" links, so the heading follows the tag.
async function ShopCatalogue({ searchParams }) {
  const sp = await searchParams;
  const { tag } = parseQuery(sp);
  return (
    <Catalogue
      basePath="/shop"
      searchParams={sp}
      title={tag ? TAGS[tag] : "Shop everything"}
      blurb="Sunglasses, power glasses, phones and accessories. Filter by shape, lens, brand or price."
      crumbs={[{ label: "Shop" }]}
    />
  );
}

export default function ShopPage({ searchParams }) {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <ShopCatalogue searchParams={searchParams} />
    </Suspense>
  );
}
