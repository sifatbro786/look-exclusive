"use client";

import { useEffect, useState } from "react";

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    ["d", Math.floor(s / 86400)],
    ["h", Math.floor((s % 86400) / 3600)],
    ["m", Math.floor((s % 3600) / 60)],
    ["s", s % 60],
  ];
}

/**
 * Ticking countdown. Renders placeholders on the server and the first client
 * pass (time differs between them, so rendering digits there would mismatch),
 * then starts ticking after mount.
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
    <span className="inline-flex gap-1.5 font-mono tabular-nums" role="timer" aria-live="off">
      {(left == null ? parts(0).map(([u]) => [u, null]) : parts(left)).map(([unit, value]) => (
        <span key={unit} className="inline-flex min-w-[3.1rem] items-baseline justify-center gap-0.5 bg-paper/10 px-2 py-1.5">
          <span className="text-xl font-medium text-mint">{value == null ? "--" : String(value).padStart(2, "0")}</span>
          <span className="text-[11px] text-paper/60">{unit}</span>
        </span>
      ))}
    </span>
  );
}
