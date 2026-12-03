import ProductCard from "@/components/ui/product-card";

/**
 * Swipeable row on phones, a grid from lg up. Native scroll snap, no carousel
 * library. Pass rail={false} for a plain wrapping grid (catalogue pages).
 */
export default function ProductGrid({ products, rail = true, columns = 4, sizes }) {
  const layout = rail
    ? "no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[68%] grid-flow-col gap-3 overflow-x-auto overflow-y-hidden px-4 sm:-mx-6 sm:auto-cols-[40%] sm:px-6 lg:mx-0 lg:grid-flow-row lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14 lg:overflow-visible lg:px-0"
    : `grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 lg:gap-x-6 lg:gap-y-14 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`;

  return (
    <ul className={layout}>
      {products.map((p) => (
        <li key={p.id} className={rail ? "snap-start" : undefined}>
          <ProductCard product={p} flashPrice={p.flashPrice} sizes={sizes} />
        </li>
      ))}
    </ul>
  );
}
