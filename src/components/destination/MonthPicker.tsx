"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { MonthGuide } from "@/content/destination-extras";

// 12 month buttons; the photo and text below follow the selected month. Opens on the current month.
// Arrow keys move between months (one tab stop for the whole row).
export default function MonthPicker({ months }: { months: MonthGuide[] }) {
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => { setSel(new Date().getMonth()); }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let n: number | undefined = step !== undefined ? (sel + step + 12) % 12 : undefined;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = 11;
    if (n === undefined) return;
    e.preventDefault();
    setSel(n);
    btns.current[n]?.focus();
  };

  const m = months[sel];
  return (
    <div>
      <div role="group" aria-label="Month" onKeyDown={onKey} className="grid grid-cols-6 border-l border-t border-linen/40 sm:grid-cols-12">
        {months.map((x, i) => (
          <button
            key={x.month}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-pressed={i === sel}
            aria-label={x.month}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            className={`min-h-[48px] border-b border-r border-linen/40 text-[15px] transition-colors duration-200 focus-visible:outline-linen ${i === sel ? "bg-linen text-ink" : "text-linen hover:bg-linen/10"}`}
          >
            {x.month.slice(0, 3)}
          </button>
        ))}
      </div>

      <div key={sel} className="fade-in mt-10 grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="relative h-[260px] overflow-hidden md:h-[340px]">
          <Image src={m.image} alt={m.imageAlt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
        </div>
        <div aria-live="polite">
          <p className="text-[13px] uppercase tracking-[0.14em] text-[#E4D3B4]">{m.month} · {m.season}</p>
          <p className="mt-3 font-serif text-[32px] leading-[1.15] text-linen md:text-[38px]">{m.where}</p>
          <p className="mt-4 max-w-[480px] text-[17px] font-light leading-[1.8] text-linen/90">{m.text}</p>
        </div>
      </div>
    </div>
  );
}
