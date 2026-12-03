import { Suspense } from "react";
import SuccessView from "@/components/checkout/success-view";

export const metadata = { title: "Order placed", robots: { index: false, follow: false } };

export default function OrderSuccess() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <Suspense fallback={<div className="h-72 animate-pulse rounded-[var(--radius-panel)] bg-surface" aria-hidden />}>
        <SuccessView />
      </Suspense>
    </div>
  );
}
