import Link from "next/link";
import SectionHead from "@/components/ui/section-head";
import FrameShapeIcon from "@/components/ui/frame-shape-icon";

export default function FrameShapes({ shapes }) {
  const visible = shapes.filter((s) => s.count > 0);

  return (
    <section className="border-y border-line bg-paper-2">
      <div className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 sm:py-20">
        <SectionHead
          index="04"
          label="Shop by shape"
          title="Know the shape you like? Start there."
          intro="Every frame on the site is tagged by its front shape, so you can skip straight to the ones that suit your face."
        />
        <ul className="grid grid-cols-2 border-l border-t border-ink/15 sm:grid-cols-4">
          {visible.map((s) => (
            <li key={s.slug} className="border-b border-r border-ink/15">
              <Link
                href={`/shop?shape=${s.slug}`}
                className="group flex h-full flex-col items-center gap-3 px-3 pb-5 pt-7 transition-colors hover:bg-card"
              >
                <FrameShapeIcon
                  shape={s.slug}
                  className="h-12 w-auto text-ink transition-colors duration-300 group-hover:text-mint-ink sm:h-14"
                />
                <span className="text-[14px] font-semibold">{s.name}</span>
                <span className="font-mono text-[11px] text-muted">{s.count} frames</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
