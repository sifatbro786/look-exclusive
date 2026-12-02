import Hero from "@/components/home/hero";
import TrustRow from "@/components/home/trust-row";
import CounterCategories from "@/components/home/counter-categories";
import ProductRail from "@/components/home/product-rail";
import FlashDeals from "@/components/home/flash-deals";
import FrameShapes from "@/components/home/frame-shapes";
import LensGuide from "@/components/home/lens-guide";
import PowerSteps from "@/components/home/power-steps";
import PhonesBand from "@/components/home/phones-band";
import Showroom from "@/components/home/showroom";
import Faq from "@/components/home/faq";
import SectionHead from "@/components/ui/section-head";
import { getCategories, getFlashDeals, getFrameShapes, getProducts } from "@/lib/data/catalog";

export default async function HomePage() {
  // All readers are cached functions, so this whole page prerenders at build
  // time and revalidates by the "catalog" tag once data comes from MongoDB.
  const [categories, shapes, flash, newEyewear, phones, accessories] = await Promise.all([
    getCategories(),
    getFrameShapes(),
    getFlashDeals(3),
    getProducts({ tag: "new", sort: "newest", perPage: 8 }),
    getProducts({ category: "phones", sort: "newest", perPage: 4 }),
    getProducts({ category: "accessories", perPage: 5 }),
  ]);

  return (
    <>
      <Hero />
      <TrustRow />
      <CounterCategories categories={categories} />

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 sm:pb-24">
        <SectionHead index="02" label="New on the counter" title="Just in this month." href="/shop?tag=new" linkLabel="All new arrivals" />
        <ProductRail products={newEyewear.products} />
      </section>

      <FlashDeals deals={flash} />
      <FrameShapes shapes={shapes} />
      <LensGuide />
      <PowerSteps />
      <PhonesBand phones={phones.products} accessories={accessories.products} />
      <Showroom />
      <Faq />
    </>
  );
}
