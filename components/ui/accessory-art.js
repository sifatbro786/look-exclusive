// Line drawings used where a product has no photo yet (accessories at launch).
// Drawn in the same stroke language as the frame shape icons, so a missing
// photo reads as a deliberate catalogue sketch instead of a broken image.

const PATHS = {
  charger: (
    <>
      <rect x="54" y="38" width="52" height="64" rx="10" />
      <path d="M68 38V20M92 38V20" />
      <rect x="70" y="84" width="20" height="7" rx="2" />
      <path d="M80 102v18c0 12 10 18 22 18h30" />
    </>
  ),
  cable: (
    <>
      <rect x="22" y="60" width="18" height="34" rx="4" />
      <path d="M26 60v-8h10v8" />
      <path d="M31 94c0 26 20 34 44 30s40-26 64-14" />
      <rect x="136" y="92" width="18" height="30" rx="4" transform="rotate(30 145 107)" />
    </>
  ),
  earbuds: (
    <>
      <rect x="36" y="56" width="88" height="56" rx="26" />
      <path d="M36 80h88" />
      <circle cx="80" cy="96" r="3" />
      <path d="M60 46c-8-14 4-24 14-18 6 4 6 12 2 18M100 46c8-14-4-24-14-18" />
    </>
  ),
  case: (
    <>
      <path d="M22 70c0-14 12-22 26-22h64c14 0 26 8 26 22v14c0 14-12 22-26 22H48c-14 0-26-8-26-22z" />
      <path d="M22 78h116" />
      <rect x="72" y="74" width="16" height="9" rx="2" />
    </>
  ),
  spray: (
    <>
      <rect x="56" y="58" width="34" height="70" rx="6" />
      <path d="M62 58V46h22v12M84 50h14" />
      <path d="M104 44l12-4M104 52h14M104 60l12 4" />
      <path d="M100 116h38l-6 12h-26z" />
    </>
  ),
};

export default function AccessoryArt({ art, className = "" }) {
  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {PATHS[art] ?? PATHS.case}
    </svg>
  );
}
