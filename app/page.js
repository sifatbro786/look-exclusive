import HeroSlider from "@/components/home/hero-slider";
import QuickLinks from "@/components/home/quick-links";
import TrustStrip from "@/components/home/trust-strip";
import ProductTabs from "@/components/home/product-tabs";
import CategoryTiles from "@/components/home/category-tiles";
import FlashDeals from "@/components/home/flash-deals";
import ShopByShape from "@/components/home/shop-by-shape";
import PowerGlasses from "@/components/home/power-glasses";
import VisitStore from "@/components/home/visit-store";
import Faq from "@/components/home/faq";
import SectionTitle from "@/components/ui/section-title";
import ProductGrid from "@/components/ui/product-grid";
import { getBanners, getCategories, getFlashDeals, getFrameShapes, getProducts } from "@/lib/data/catalog";

export default async function HomePage() {
  // Every reader is a cached function, so the page prerenders at build time and
  // revalidates by tag ("catalog", "banners") once data comes from MongoDB.
  const [banners, categories, shapes, flash, fresh, best, sale, phones] = await Promise.all([
    getBanners(),
    getCategories(),
    getFrameShapes(),
    getFlashDeals(4),
    getProducts({ tag: "new", perPage: 8 }),
    getProducts({ tag: "bestseller", perPage: 8 }),
    getProducts({ onSale: true, perPage: 8 }),
    getProducts({ category: "phones", perPage: 4 }),
  ]);

  return (
    <div className="mx-auto max-w-[1520px] space-y-20 px-4 pt-4 sm:space-y-32 sm:px-8 sm:pt-6 lg:px-10">
      <h1 className="sr-only">Look Exclusive: sunglasses, power glasses, phones and accessories in Dhaka</h1>

      <div className="space-y-5">
        <HeroSlider banners={banners} />
        <QuickLinks />
      </div>

      <TrustStrip />

      <ProductTabs
        title="Shop eyewear and more"
        tabs={[
          { key: "new", label: "New in", products: fresh.products, href: "/shop?tag=new" },
          { key: "best", label: "Best sellers", products: best.products, href: "/shop?tag=bestseller" },
          { key: "sale", label: "On sale", products: sale.products, href: "/offers" },
        ]}
      />

      <CategoryTiles categories={categories} />
      <FlashDeals deals={flash} />
      <ShopByShape shapes={shapes} />
      <PowerGlasses />

      <section>
        <SectionTitle title="Phones" subtitle="Official and unofficial, warranty shown on every listing." href="/shop/phones" />
        <ProductGrid products={phones.products} />
      </section>

      <VisitStore />
      <Faq />
    </div>
  );
}
