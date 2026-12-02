"use client";

import { useEffect, useState } from "react";

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    ["Days", Math.floor(s / 86400)],
    ["Hrs", Math.floor((s % 86400) / 3600)],
    ["Min", Math.floor((s % 3600) / 60)],
    ["Sec", s % 60],
  ];
}

/**
 * Ticking countdown. Renders placeholders on the server and the first client
 * pass (the time differs between them, so digits there would mismatch), then
 * starts ticking after mount.
 */
export default function Countdown({ endsAt, onExpire }) {
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const end = new Date(endsAt).getTime();
    const tick = () => {
      const ms = end - Date.now();
      setLeft(ms);
      if (ms <= 0) onExpire?.();
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [endsAt, onExpire]);

  return (
    <span className="inline-flex gap-1.5 tabular-nums" role="timer" aria-live="off">
      {(left == null ? parts(0).map(([u]) => [u, null]) : parts(left)).map(([unit, value]) => (
        <span key={unit} className="grid min-w-12 place-items-center rounded-lg bg-white px-2 py-1.5 leading-none">
          <span className="text-[18px] font-semibold">{value == null ? "--" : String(value).padStart(2, "0")}</span>
          <span className="mt-1 text-[10.5px] text-muted">{unit}</span>
        </span>
      ))}
    </span>
  );
}
