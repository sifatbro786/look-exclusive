import { Suspense } from "react";
import Catalogue from "@/components/catalog/catalogue";
import CatalogueSkeleton from "@/components/catalog/catalogue-skeleton";
import { parseQuery } from "@/lib/catalog/query";

export const metadata = {
  title: "Search",
  // Result pages are thin and endless; keep them out of the index.
  robots: { index: false, follow: true },
};

async function SearchCatalogue({ searchParams }) {
  const sp = await searchParams;
  const { q } = parseQuery(sp);
  return (
    <Catalogue
      basePath="/search"
      searchParams={sp}
      requireQuery
      searchBox
      pills={null}
      title={q ? `Results for “${q}”` : "Search"}
      blurb={q ? undefined : "Find a frame, a brand or a phone."}
      crumbs={[{ label: "Search" }]}
    />
  );
}

export default function SearchPage({ searchParams }) {
  return (
    <Suspense fallback={<CatalogueSkeleton />}>
      <SearchCatalogue searchParams={searchParams} />
    </Suspense>
  );
}
