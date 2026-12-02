import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="paper-grain mx-auto flex max-w-[1400px] flex-col items-center px-4 py-20 text-center sm:py-28">
      <div aria-hidden="true" className="select-none">
        <p className="display text-[clamp(6rem,22vw,13rem)] tracking-[0.08em]">404</p>
        <p className="mt-2 font-mono text-[clamp(0.9rem,2.4vw,1.4rem)] tracking-[0.4em] text-ink-2">P A G E</p>
        <p className="mt-2 font-mono text-[clamp(0.6rem,1.4vw,0.85rem)] tracking-[0.5em] text-muted">N O T F O U N D</p>
      </div>
      <h1 className="mt-10 text-xl font-semibold">This page is out of focus.</h1>
      <p className="mt-2 max-w-sm text-[15px] text-ink-2">The link may be old, or the product has left the counter.</p>
      <div className="mt-8 flex gap-2">
        <Link href="/" className="bg-ink px-5 py-3 text-sm font-medium text-paper hover:bg-g15">Back home</Link>
        <Link href="/shop" className="border border-ink px-5 py-3 text-sm font-medium hover:bg-ink hover:text-paper">Browse the shop</Link>
      </div>
    </section>
  );
}
