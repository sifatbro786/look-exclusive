// Policy and about copy, first draft for the client to confirm (CONFIRM values
// live in site-config). Phase 4 moves this to the CMS; pages read through this
// module so that swap touches one file.

import { siteConfig } from "@/lib/site-config";
import { formatTaka } from "@/lib/format";

export function getPolicies() {
  const p = siteConfig.policies;
  const s = siteConfig.showroom;
  const shop = `${s.mall}, Level ${s.unit.level}, Block ${s.unit.block}, Shop ${s.unit.shop}, ${s.street}`;
  return {
    delivery: {
      title: "Delivery",
      intro: "We deliver across Bangladesh and the charge is shown at checkout before you confirm.",
      sections: [
        { h: "Charges and time", body: [`Inside Dhaka: ${formatTaka(p.insideDhakaDelivery)}, usually ${p.insideDhakaDays}.`, `Outside Dhaka: ${formatTaka(p.outsideDhakaDelivery)}, usually ${p.outsideDhakaDays}.`, `Delivery is free on orders above ${formatTaka(p.freeDeliveryAbove)}.`] },
        { h: "Power glasses", body: [`Glasses with your lens are made after we confirm your power by phone. Allow ${p.lensReadyDays} before dispatch. Branded lenses that we order in take longer, the time is shown when you choose the lens.`] },
        { h: "Collect from the shop", body: [`You can order online and collect at ${shop}. Hours: ${s.hours}.`] },
      ],
    },
    returns: {
      title: "Returns and exchange",
      intro: `Exchange within ${p.exchangeDays} days of delivery.`,
      sections: [
        { h: "What can be exchanged", body: ["Frames, sunglasses and accessories that are unworn, undamaged and in the original box.", "Power glasses with your lens fitted can be exchanged only for a fitting or manufacturing fault."] },
        { h: "How to ask", body: [`Call ${siteConfig.contact.phone} or message us on WhatsApp with your order number. We arrange the pickup or you can bring it to the shop.`] },
      ],
    },
    warranty: {
      title: "Warranty",
      intro: "Phones carry the warranty written on their product page.",
      sections: [
        { h: "Official phones", body: ["Covered by the brand's official warranty in Bangladesh. Keep the box and invoice."] },
        { h: "Unofficial phones", body: ["Covered by our shop warranty. The product page says for how long and what it covers."] },
        { h: "Frames and lenses", body: ["Manufacturing faults are covered. Scratches, drops and normal wear are not."] },
      ],
    },
    privacy: {
      title: "Privacy",
      intro: "We only use your details to deliver and support your order.",
      sections: [
        { h: "What we collect", body: ["Name, phone number, address and, if you give it, email. For power glasses, the prescription you provide."] },
        { h: "How we use it", body: ["To confirm and deliver your order, to contact you about it, and to handle exchanges. We do not sell your data."] },
        { h: "Payments", body: ["Online payments are handled by the payment gateway. We never see or store your card or mobile wallet details."] },
        { h: "Questions", body: [`Write to ${siteConfig.contact.email}.`] },
      ],
    },
    terms: {
      title: "Terms of service",
      intro: "By placing an order you agree to these terms.",
      sections: [
        { h: "Orders", body: ["An order is confirmed when we call you. We may cancel an order if the product is out of stock or the details cannot be verified."] },
        { h: "Prices", body: ["Prices are in Bangladeshi Taka. The amount at checkout, including delivery, is the amount you pay."] },
        { h: "Product photos", body: ["Colours can look slightly different on your screen. Check the product when it arrives."] },
      ],
    },
  };
}

export const POLICY_SLUGS = ["delivery", "returns", "warranty", "privacy", "terms"];
