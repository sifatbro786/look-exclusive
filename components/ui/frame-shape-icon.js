// Front view outlines of frame shapes. One lens is drawn and mirrored, so the
// pair is always symmetric. viewBox is 160 x 64: left lens around x=44.

const LENS = {
  round: <circle cx="44" cy="34" r="21" />,
  oval: <ellipse cx="44" cy="34" rx="26" ry="16" />,
  square: <rect x="17" y="13" width="53" height="41" rx="7" />,
  rectangle: <rect x="13" y="20" width="58" height="27" rx="6" />,
  wayfarer: <path d="M12 15 L72 17 L68 44 Q66 53 56 53 L29 53 Q19 53 17 45 Z" />,
  "cat-eye": <path d="M10 13 Q34 16 71 19 Q71 41 59 49 Q47 55 32 51 Q18 47 16 33 Q15 22 10 13 Z" />,
  geometric: <path d="M24 13 L60 13 L71 26 L71 42 L60 55 L24 55 L14 42 L14 26 Z" />,
  rimless: <rect x="15" y="16" width="56" height="36" rx="10" strokeDasharray="3 4" />,
};

// The brow bar on a wayfarer is what makes it read as one at small sizes.
const EXTRA = {
  wayfarer: <path d="M12 15 L72 17" strokeWidth="4.5" />,
  rimless: <path d="M15 22 v-2 M71 22 v-2" strokeWidth="3" />,
};

export default function FrameShapeIcon({ shape, className = "" }) {
  const lens = LENS[shape] ?? LENS.square;
  const bridge = shape === "rimless" ? "M71 24 Q80 18 89 24" : "M70 27 Q80 19 90 27";

  return (
    <svg
      viewBox="0 0 160 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g>
        {lens}
        {EXTRA[shape]}
      </g>
      <g transform="translate(160 0) scale(-1 1)">
        {lens}
        {EXTRA[shape]}
      </g>
      <path d={bridge} />
      <path d="M12 19 L3 17 M148 19 L157 17" />
    </svg>
  );
}
