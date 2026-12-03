"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const TOPICS = ["Order help", "Power glasses", "A phone", "Sunglasses", "Exchange or warranty", "Something else"];
const field = "h-12 w-full rounded-xl border border-line bg-white px-3.5 text-[15.5px] outline-none transition-colors focus:border-ink";

/**
 * No backend yet, so the message is handed to WhatsApp ready to send. It is
 * also honest: the shop answers on WhatsApp anyway. Phase 3 can add an email
 * route next to it without changing this form's fields.
 */
export default function WhatsappForm() {
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const href = `${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(
    `Hi, ${topic}.${name.trim() ? ` I am ${name.trim()}.` : ""}${message.trim() ? `\n${message.trim()}` : ""}`,
  )}`;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        window.open(href, "_blank", "noopener,noreferrer");
      }}
      className="space-y-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-1.5 block text-[14px] font-medium text-ink-2">Your name</label>
          <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="c-topic" className="mb-1.5 block text-[14px] font-medium text-ink-2">What is it about</label>
          <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
            {TOPICS.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="c-msg" className="mb-1.5 block text-[14px] font-medium text-ink-2">Message</label>
        <textarea id="c-msg" rows={4} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us what you are looking for" className={`${field} h-auto py-3`} />
      </div>
      <button type="submit" className="inline-flex h-13 items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-[15.5px] font-semibold text-ivory transition-colors hover:bg-forest-2">
        Send on WhatsApp <ArrowUpRight className="size-4.5" strokeWidth={2} />
      </button>
      <p className="text-[13.5px] text-muted">Opens WhatsApp with your message ready. Nothing is sent until you press send there.</p>
    </form>
  );
}
