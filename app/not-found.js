import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="text-[72px] font-semibold leading-none text-ink/15">404</p>
      <h1 className="mt-4 text-2xl font-semibold">We could not find that page</h1>
      <p className="mt-2 text-[15px] text-muted">The link may be old, or the product is no longer available.</p>
      <div className="mt-8 flex gap-2">
        <Link href="/" className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white hover:bg-brand">Back to home</Link>
        <Link href="/shop" className="rounded-full border border-line px-6 py-3 text-sm font-medium hover:border-ink">Browse the shop</Link>
      </div>
    </section>
  );
}
