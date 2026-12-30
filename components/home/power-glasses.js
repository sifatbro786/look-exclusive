import Link from "next/link";
import Image from "next/image";
import { formatTaka } from "@/lib/format";
import { getLensCatalogue } from "@/lib/data/catalog";
import { brandsFor } from "@/lib/lens/pricing";

const STEPS = [
  { title: "Choose a frame", text: "Every power glasses frame on the site can take your lens." },
  { title: "Pick your lens", text: null },
  { title: "Send your eye power", text: "Type it in, or upload a photo of your prescription. We call to confirm before making the lens." },
];

export default async function PowerGlasses() {
  const brands = brandsFor(await getLensCatalogue(), "single-vision");
  return (
    <section className="grid overflow-hidden rounded-[var(--radius-panel)] bg-mint-100 lg:grid-cols-2">
      <div className="relative aspect-[4/3] bg-surface lg:aspect-auto">
        <Image
          src="/images/products/eg-falcon-black-blue.jpg"
          alt="Black square power glasses frame"
          fill
          sizes="(min-width:1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="p-6 sm:p-10 lg:p-12">
        <h2 className="text-[30px] font-semibold leading-[1.1] sm:text-[42px]">Power glasses, made to your prescription</h2>
        <p className="mt-2 text-[16px] text-ink-2">We fit the lens in our shop and deliver the finished glasses.</p>

        <ol className="mt-8 space-y-6">
          {STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-[13px] font-semibold text-white">{i + 1}</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[16px] font-medium">{s.title}</h3>
                {s.text ? (
                  <p className="mt-1 text-[15.5px] leading-relaxed text-ink-2">{s.text}</p>
                ) : (
                  <ul className="mt-2.5 space-y-2">
                    {brands.map((b) => (
                      <li key={b.slug} className="flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-2.5 text-[15px]">
                        <span>
                          <span className="font-medium">{b.name}</span>
                          <span className="block text-[14px] text-ink-2">{b.note}</span>
                        </span>
                        <span className="shrink-0 font-medium tabular-nums">from {formatTaka(b.from)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <Link
          href="/shop/power-glasses"
          className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-[15.5px] font-medium text-white transition-colors hover:bg-brand"
        >
          Browse power frames
        </Link>
      </div>
    </section>
  );
}
