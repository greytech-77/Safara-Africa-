"use client";
import Link from "next/link";
import { useState } from "react";
import { track } from "@/lib/track";

// "60-second trip match": pick a style, then go to the matching itineraries (or travel style page).
const STYLES = [
  { label: "First safari", sub: "Serengeti + Ngorongoro", href: "/tours/tarangire-serengeti-ngorongoro-5-days" },
  { label: "Honeymoon", sub: "Bush + beach", href: "/travel-styles/honeymoons" },
  { label: "Family", sub: "Kid-friendly parks", href: "/travel-styles/family-safaris" },
  { label: "Adventure", sub: "Kilimanjaro + safari", href: "/destinations/kilimanjaro" },
];

export default function TripMatch() {
  const [pick, setPick] = useState(0);
  return (
    <>
      <div role="radiogroup" aria-label="Choose a trip style" className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        {STYLES.map((s, i) => {
          const on = pick === i;
          return (
            <button
              key={s.label}
              type="button"
              role="radio"
              aria-checked={on}
              onClick={() => setPick(i)}
              className={`flex min-h-[96px] flex-col gap-1.5 p-[18px] text-left text-ink transition-colors ${on ? "border-2 border-[#8A6532] bg-[#F1EADF]" : "border border-[#e6dfd3] bg-white hover:border-[#cfc6b8]"}`}
            >
              <span className="font-serif text-[22px] leading-tight">{s.label}</span>
              <span className="text-[12px] text-[#6b665e]">{s.sub}</span>
            </button>
          );
        })}
      </div>
      <Link
        href={STYLES[pick].href}
        onClick={() => track("generate_lead", { source: "trip-match", style: STYLES[pick].label })}
        className="mt-6 inline-flex min-h-[48px] items-center rounded-[6px] bg-[#5C3F26] px-7 py-4 text-[14px] tracking-[0.04em] text-white transition-colors hover:bg-[#6E4D2F]"
      >
        See my matching itineraries →
      </Link>
    </>
  );
}
