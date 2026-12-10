"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

export type RegionPanel = { name: string; label: string; title: string; text: string; image: string; imageAlt: string; places: { slug: string; name: string }[] };

// Region tabs (arrow keys move between them) and one panel: photo left, text and place links right.
export default function RegionTabs({ regions }: { regions: RegionPanel[] }) {
  const [sel, setSel] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    const n = (sel + step + regions.length) % regions.length;
    setSel(n);
    tabs.current[n]?.focus();
  };

  const r = regions[sel];
  return (
    <div>
      <div role="group" aria-label="Regions" onKeyDown={onKey} className="no-scrollbar -mx-[6vw] flex gap-8 overflow-x-auto border-b border-line px-[6vw] lg:mx-0 lg:px-0">
        {regions.map((x, i) => (
          <button
            key={x.name}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            aria-pressed={i === sel}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            className={`-mb-px shrink-0 whitespace-nowrap border-b-2 pb-3 font-serif text-[24px] transition-colors duration-200 ${i === sel ? "border-line-strong text-ink" : "border-transparent text-stone hover:text-ink"}`}
          >
            {x.name}
          </button>
        ))}
      </div>

      <div key={sel} className="fade-in mt-10 grid gap-8 md:grid-cols-[55fr_45fr] md:items-center md:gap-14">
        <div className="relative h-[300px] overflow-hidden md:h-[460px]">
          <Image src={r.image} alt={r.imageAlt} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div>
          <p className="text-[13px] uppercase tracking-[0.14em] text-gold-dark">{r.label}</p>
          <h3 className="mt-3 font-serif text-[32px] font-medium leading-[1.1] text-ink md:text-[40px]">{r.title}</h3>
          <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{r.text}</p>
          {r.places.length > 0 && (
            <>
              <p className="mt-8 text-[13px] uppercase tracking-[0.14em] text-stone">Places in this region</p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {r.places.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/destinations/${p.slug}`} className="inline-flex min-h-[40px] items-center rounded-[40px] border border-line-strong px-4 text-[15px] text-ink transition-colors hover:border-ink">{p.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
