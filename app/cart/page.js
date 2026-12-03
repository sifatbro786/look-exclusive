import CartPage from "@/components/cart/cart-page";

export const metadata = { title: "Cart", robots: { index: false, follow: false } };

export default function Cart() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <h1 className="mb-8 text-[32px] font-semibold leading-tight sm:text-[44px]">Your cart</h1>
      <CartPage />
    </div>
  );
}
