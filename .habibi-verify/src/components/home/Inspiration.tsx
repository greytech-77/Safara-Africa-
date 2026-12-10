"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

export type Mood = { pill: string; line: string; image: string; alt: string; href: string };

// Pills on the left change the photo and line on the right (300ms crossfade).
export default function Inspiration({ moods }: { moods: Mood[] }) {
  const [i, setI] = useState(0);
  const cur = moods[i];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <SectionHeading title="Find your" italic="inspiration" />
        <p className="mt-6 max-w-[420px] text-[17px] font-light leading-[1.8] text-body">Choose how you would like to travel, and see where it could take you.</p>
        <div role="group" aria-label="Ways to travel" className="mt-8 flex flex-wrap gap-3">
          {moods.map((m, n) => (
            <button
              key={m.pill}
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={`min-h-[44px] rounded-[40px] border px-5 text-[15px] transition-colors duration-200 ${n === i ? "border-ink bg-ink text-linen" : "border-line-strong text-ink hover:border-ink"}`}
            >
              {m.pill}
            </button>
          ))}
        </div>
        <Link href="/travel-styles" className="btn-secondary mt-10">All ways to travel</Link>
      </div>

      <figure>
        <Link href={cur.href} className="relative block h-[360px] overflow-hidden bg-sand lg:h-[520px]" aria-label={`${cur.pill}: ${cur.line}`}>
          {moods.map((m, n) => (
            <Image
              key={m.pill}
              src={m.image}
              alt={n === i ? m.alt : ""}
              aria-hidden={n !== i}
              fill
              sizes="(min-width:1024px) 58vw, 100vw"
              className={`object-cover transition-opacity duration-300 motion-reduce:transition-none ${n === i ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </Link>
        <figcaption aria-live="polite" className="mt-4 font-serif text-[22px] italic leading-snug text-ink">{cur.line}</figcaption>
      </figure>
    </div>
  );
}
