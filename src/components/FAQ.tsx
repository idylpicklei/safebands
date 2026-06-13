"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { question: "Is SafeBand safe for kids to wear all day?", answer: "Yes. SafeBand is made from hypoallergenic, medical-grade silicone and has been tested for all-day comfort. It is lightweight, waterproof, and designed for ages 4 and up." },
  { question: "How accurate is the GPS tracking?", answer: "SafeBand uses multi-band GPS with assisted positioning for accuracy within 10 feet in most conditions. Location updates every 30 seconds when your child is on the move." },
  { question: "What happens when my child presses the SOS button?", answer: "An instant push notification and SMS alert is sent to all linked parent accounts, along with their exact GPS coordinates. The band also vibrates to let your child know help is on the way." },
  { question: "Can both parents access the same account?", answer: "Absolutely. Family and Premium plans include co-parent sharing, so both caregivers can view locations, manage Safe Zones, and receive alerts." },
  { question: "How long does the battery last?", answer: "Up to 7 days on a single charge with typical use. You will receive a low-battery alert in the app when it is time to charge, and a full charge takes about 2 hours." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-brand-50/50 py-20 lg:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-900 sm:text-4xl">Questions? We have got answers.</h2>
        </div>
        <div className="mt-12 space-y-3">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="overflow-hidden rounded-2xl border border-brand-100 bg-white">
              <button type="button" className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left" onClick={() => setOpenIndex(openIndex === index ? null : index)} aria-expanded={openIndex === index}>
                <span className="font-semibold text-brand-900">{faq.question}</span>
                <ChevronDown className={`h-5 w-5 shrink-0 text-brand-500 transition-transform ${openIndex === index ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {openIndex === index && (
                <div className="border-t border-brand-50 px-6 pb-5 pt-2">
                  <p className="leading-relaxed text-slate-600">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}