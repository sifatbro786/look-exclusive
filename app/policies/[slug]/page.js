import { notFound } from "next/navigation";
import Link from "next/link";
import { getPolicies, POLICY_SLUGS } from "@/lib/policies";

export function generateStaticParams() {
  return POLICY_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = getPolicies()[slug];
  return page ? { title: page.title, description: page.intro, alternates: { canonical: `/policies/${slug}` } } : {};
}

export default async function PolicyPage({ params }) {
  const { slug } = await params;
  const page = getPolicies()[slug];
  if (!page) notFound();
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <div className="max-w-3xl">
        <h1 className="text-[32px] font-semibold leading-tight sm:text-[48px]">{page.title}</h1>
        <p className="mt-3 text-[18px] text-ink-2">{page.intro}</p>
        <div className="mt-10 space-y-9">
          {page.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-[21px] font-semibold">{s.h}</h2>
              <div className="mt-2.5 space-y-2 text-[16.5px] leading-relaxed text-ink-2">
                {s.body.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mt-12 text-[15px] text-muted">
          Need something else? <Link href="/contact" className="font-medium text-ink underline underline-offset-4">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}
