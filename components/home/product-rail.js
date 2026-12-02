import ProductCard from "@/components/ui/product-card";

/**
 * Swipeable row on phones (the bulk of Facebook traffic), a plain grid from
 * lg up. Native scroll snap, no carousel library.
 */
export default function ProductRail({ products, columns = 4 }) {
  const lg = columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  return (
    <ul
      className={`no-scrollbar -mx-4 grid snap-x snap-mandatory auto-cols-[74%] grid-flow-col gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:auto-cols-[42%] sm:px-6 lg:mx-0 lg:grid-flow-row ${lg} lg:gap-x-5 lg:gap-y-10 lg:overflow-visible lg:px-0`}
    >
      {products.map((p) => (
        <li key={p.id} className="snap-start">
          <ProductCard product={p} flashPrice={p.flashPrice} />
        </li>
      ))}
    </ul>
  );
}
