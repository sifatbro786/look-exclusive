// Shown while searchParams resolve. Matches the real layout so nothing jumps.
export default function CatalogueSkeleton() {
  return (
    <div className="mx-auto max-w-[1520px] px-4 pt-4 sm:px-8 sm:pt-6 lg:px-10" aria-busy="true">
      <div className="h-[220px] rounded-[var(--radius-panel)] bg-surface sm:h-[280px]" />
      <div className="mt-10 grid gap-x-12 lg:grid-cols-[272px_minmax(0,1fr)]">
        <div className="hidden space-y-6 lg:block">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 rounded-xl bg-surface" />
          ))}
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-6">
          {Array.from({ length: 6 }, (_, i) => (
            <li key={i}>
              <div className="aspect-[4/3] rounded-[var(--radius-card)] bg-surface" />
              <div className="mt-4 h-4 w-2/3 rounded bg-surface" />
              <div className="mt-2 h-4 w-1/3 rounded bg-surface" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
