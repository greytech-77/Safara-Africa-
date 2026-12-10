"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type FeatureLodge = { slug: string; name: string; area: string; type?: string; text: string; bestFor?: string; image: string };

const arrow =
  "grid size-[50px] place-items-center rounded-full border border-line-strong text-ink transition-colors duration-200 hover:border-ink";

// "Where to stay": one lodge at a time in a large panel, a row of small lodge buttons under it,
// and prev/next arrows with a counter. With one lodge only the panel shows.
export default function LodgeFeature({ heading, lodges }: { heading: ReactNode; lodges: FeatureLodge[] }) {
  const [i, setI] = useState(0);
  const many = lodges.length > 1;
  const go = (d: 1 | -1) => setI((n) => (n + d + lodges.length) % lodges.length);
  const l = lodges[i];

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
        {heading}
        {many && (
          <div className="flex shrink-0 items-center gap-3">
            <span className="mr-2 text-[15px] tabular-nums text-stone" aria-live="polite">{i + 1} / {lodges.length}</span>
            <button type="button" className={arrow} onClick={() => go(-1)} aria-label="Previous lodge"><ChevronLeft size={20} strokeWidth={1.5} aria-hidden /></button>
            <button type="button" className={arrow} onClick={() => go(1)} aria-label="Next lodge"><ChevronRight size={20} strokeWidth={1.5} aria-hidden /></button>
          </div>
        )}
      </div>

      <div key={l.slug} className="fade-in grid bg-linen md:grid-cols-[55fr_45fr]">
        <div className="relative min-h-[280px] md:min-h-[440px]">
          <Image src={l.image} alt={l.name} fill sizes="(min-width:768px) 55vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="text-[13px] uppercase tracking-[0.14em] text-gold">{[l.area, l.type].filter(Boolean).join(" · ")}</p>
          <h3 className="mt-3 font-serif text-[32px] font-medium leading-[1.1] text-ink md:text-[36px]">{l.name}</h3>
          <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{l.text}</p>
          {l.bestFor && <p className="mt-3 text-[15px] text-stone">Best for: {l.bestFor}</p>}
          <Link href={`/lodges/${l.slug}`} className="text-link mt-6 self-start">Discover the lodge</Link>
        </div>
      </div>

      {many && (
        <ul className="no-scrollbar mt-5 flex gap-3 overflow-x-auto md:flex-wrap">
          {lodges.map((x, n) => (
            <li key={x.slug} className="shrink-0">
              <button
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                className={`flex items-center gap-3 bg-linen p-2 pr-4 text-left outline-1 outline-offset-0 transition-[outline-color] ${n === i ? "outline outline-ink" : "outline outline-transparent hover:outline-line"}`}
              >
                <span className="relative size-14 shrink-0 overflow-hidden"><Image src={x.image} alt="" fill sizes="56px" className="object-cover" /></span>
                <span>
                  <span className="block font-serif text-[20px] leading-tight text-ink">{x.name}</span>
                  <span className="block text-[13px] text-stone">{x.area}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
