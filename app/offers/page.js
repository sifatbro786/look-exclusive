import { Suspense } from "react";
import Catalogue from "@/components/catalog/catalogue";
import CatalogueSkeleton from "@/components/catalog/catalogue-skeleton";

export const metadata = {
  title: "Offers",
  description: "Discounted sunglasses, power glasses, phones and accessories at Look Exclusive.",
  alternates: { canonical: "/offers" },
};

export default function OffersPage({ searchParams }) {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <Catalogue
        basePath="/offers"
        searchParams={searchParams}
        fixed={{ onSale: true }}
        title="Offers"
        blurb="Marked down frames, phones and accessories, plus flash sale items."
        crumbs={[{ label: "Offers" }]}
      />
    </Suspense>
  );
}
