import TrackForm from "@/components/checkout/track-form";

export const metadata = { title: "Track your order", robots: { index: false, follow: true } };

export default function TrackOrder() {
  return (
    <div className="mx-auto max-w-[1520px] px-3 py-10 sm:px-8 sm:py-14 lg:px-10">
      <h1 className="text-[32px] font-semibold leading-tight sm:text-[44px]">Track your order</h1>
      <p className="mb-8 mt-2 text-[16px] text-muted">Enter the order number from your confirmation and your mobile number.</p>
      <TrackForm />
    </div>
  );
}
