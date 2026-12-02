import { formatTaka } from "@/lib/format";

/** Price with an optional struck through compare price. */
export default function Price({ price, compareAtPrice, className = "", size = "base" }) {
  const big = size === "lg";
  return (
    <p className={`flex items-baseline gap-2 ${className}`}>
      <span className={`${big ? "text-2xl" : "text-[15px]"} font-semibold tabular-nums`}>{formatTaka(price)}</span>
      {compareAtPrice > price && (
        <s className={`${big ? "text-base" : "text-[13px]"} text-muted tabular-nums`}>
          <span className="sr-only">Was </span>
          {formatTaka(compareAtPrice)}
        </s>
      )}
    </p>
  );
}
