import { Plus } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";

// Copy is a first draft for the client to confirm. Phase 4 moves it to the CMS.
function getFaqs() {
  const p = siteConfig.policies;
  return [
    {
      q: "How do I pay?",
      a: "Cash on delivery anywhere in Bangladesh, or pay online with bKash, Nagad, Rocket or a card. For some cash on delivery orders we ask for a small advance to confirm.",
    },
    {
      q: "What does delivery cost and how long does it take?",
      a: `Inside Dhaka ${formatTaka(p.insideDhakaDelivery)}, usually ${p.insideDhakaDays}. Outside Dhaka ${formatTaka(p.outsideDhakaDelivery)}, usually ${p.outsideDhakaDays}. The exact charge is shown at checkout before you confirm.`,
    },
    {
      q: "Can I exchange a frame?",
      a: `Yes, within ${p.exchangeDays} days if it is unworn and in the original box. Power glasses fitted with your lens can be exchanged only for a fitting fault.`,
    },
    {
      q: "How do power glasses work online?",
      a: "Pick a frame, choose a lens, then type your power or upload a photo of your prescription. We confirm it with you on the phone before the lens is cut.",
    },
    {
      q: "Are phones official or unofficial?",
      a: "Both are available and every phone listing says which one it is, along with the warranty that comes with it.",
    },
  ];
}

export default function Faq() {
  const faqs = getFaqs();
  return (
    <section className="grid gap-8 lg:grid-cols-[1fr_2fr]">
      <div>
        <h2 className="text-[24px] font-semibold leading-tight sm:text-[28px]">Common questions</h2>
        <p className="mt-2 text-[15px] text-muted">Anything else? Message us on WhatsApp.</p>
      </div>
      <div className="space-y-2">
        {faqs.map((f) => (
          <details key={f.q} className="group rounded-[var(--radius-card)] bg-surface px-5 open:bg-white open:ring-1 open:ring-line">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-[15.5px] font-medium [&::-webkit-details-marker]:hidden">
              {f.q}
              <Plus className="size-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-45" strokeWidth={1.75} />
            </summary>
            <p className="max-w-2xl pb-5 text-[14.5px] leading-relaxed text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
