"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";

// Questions families ask: an accordion of real buttons (aria-expanded); several can be open at once.
export default function HabibiFaq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <ul className="divide-y divide-line-strong border-y border-line-strong">
      {items.map((it, i) => {
        const isOpen = open.has(i);
        return (
          <li key={it.q}>
            <h3>
              <button
                id={`faq-q-${i}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => toggle(i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-start font-serif text-[22px] font-medium leading-snug text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:text-[24px]"
              >
                {it.q}
                <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-line-strong">
                  {isOpen ? <Minus size={16} strokeWidth={1.5} /> : <Plus size={16} strokeWidth={1.5} />}
                </span>
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} hidden={!isOpen} className="pb-6 pe-14 text-[16px] font-light leading-[1.8] text-body">
              {it.a}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
