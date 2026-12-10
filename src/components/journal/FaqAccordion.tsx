"use client";
import { useState } from "react";
import type { Faq } from "@/content/journal";
import { Inline } from "./Inline";

// FAQ accordion: one answer open at a time, the first open by default.
export default function FaqAccordion({ faqs, id }: { faqs: Faq[]; id: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="flex flex-col border-t border-[#e6dfd3]">
      {faqs.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q} className="border-b border-[#e6dfd3]">
            <h3 className="m-0">
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={on}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex min-h-[44px] w-full items-center justify-between gap-4 py-5 text-left font-serif text-[22px] font-medium leading-snug text-ink"
              >
                {f.q}
                <span aria-hidden className="font-sans text-[20px] text-[#8A6532]">{on ? "−" : "+"}</span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!on}>
              <p className="mb-5 text-[15px] leading-[1.7] text-[#4a4f57]"><Inline text={f.a} /></p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
