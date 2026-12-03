import Link from "next/link";
import SectionTitle from "@/components/ui/section-title";
import FrameShapeIcon from "@/components/ui/frame-shape-icon";

export default function ShopByShape({ shapes }) {
  const visible = shapes.filter((s) => s.count > 0);

  return (
    <section>
      <SectionTitle title="Shop by frame shape" subtitle="Know what suits your face? Start with the shape." />
      <ul className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto overflow-y-hidden px-4 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0 lg:grid-cols-8">
        {visible.map((s) => (
          <li key={s.slug} className="w-32 shrink-0 sm:w-auto">
            <Link
              href={`/shop?shape=${s.slug}`}
              className="group flex flex-col items-center gap-2 rounded-[var(--radius-card)] border border-line px-2 pb-5 pt-7 transition-colors hover:border-ink"
            >
              <FrameShapeIcon shape={s.slug} className="h-12 w-auto text-ink-2 transition-colors group-hover:text-ink" />
              <span className="text-[15px] font-medium">{s.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
