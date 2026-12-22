"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SectionHeading from "./SectionHeading";

export type Mood = { pill: string; cta: string; line: string; image: string; alt: string; href: string };

// The home page's "Find your inspiration": the experiences, then Family and Friends. Pills on the left change the photo on the right (300ms crossfade), with its line and "View …" button inside the photo.
export default function Inspiration({ moods }: { moods: Mood[] }) {
  const [i, setI] = useState(0);
  const cur = moods[i];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div>
        <SectionHeading title="Find your" italic="inspiration" />
        <p className="mt-6 max-w-[420px] text-[17px] leading-[1.8] text-body">Choose what you would most like to do, and see where it could take you.</p>
        <div role="group" aria-label="Experiences" className="mt-8 flex flex-wrap gap-3">
          {moods.map((m, n) => (
            <button
              key={m.pill}
              type="button"
              aria-pressed={n === i}
              onClick={() => setI(n)}
              className={`min-h-[44px] rounded-[2px] border px-5 text-[15px] transition-colors duration-200 ${n === i ? "border-ink bg-ink text-linen" : "border-line-strong text-ink hover:border-ink"}`}
            >
              {m.pill}
            </button>
          ))}
        </div>
        <Link href="/experiences" className="btn-secondary mt-10">All experiences</Link>
      </div>

      <div>
        <Link href={cur.href} className="group relative block h-[400px] overflow-hidden bg-tint lg:h-[460px]" aria-label={`${cur.cta}. ${cur.line}`}>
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
          <span aria-hidden className="absolute inset-x-0 bottom-0 flex flex-col items-start gap-5 bg-gradient-to-t from-black/75 via-black/45 to-transparent p-6 pt-28 sm:flex-row sm:items-end sm:justify-between lg:p-8 lg:pt-32">
            <span className="max-w-[380px] text-balance font-serif text-[24px] italic leading-snug text-white lg:text-[26px]">{cur.line}</span>
            <span className="btn-light shrink-0">{cur.cta}</span>
          </span>
        </Link>
        <p aria-live="polite" className="sr-only">{cur.line}</p>
      </div>
    </div>
  );
}
