"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TIER_LABEL, type Itinerary, type Stay, type Tier } from "@/content/itinerary-core";
import { useItinerary } from "./ItineraryState";

// Segmented control: Mid-range / Luxury / Exclusive. Hidden when the trip has only one level.
export function TierSwitch() {
  const { tiers, tier, setTier } = useItinerary();
  if (tiers.length < 2) return <p className="text-[13px] text-[#4a4f57]">Accommodation level: <strong className="text-ink">{TIER_LABEL[tier]}</strong></p>;
  return (
    <div role="group" aria-label="Accommodation level" className="flex border border-[#cfc6b8]">
      {tiers.map((t) => (
        <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(t)}
          className={`min-h-[44px] px-4 py-3 text-[13px] transition-colors ${tier === t ? "bg-ink text-linen" : "bg-white text-ink hover:bg-[#F1EADF]"}`}>
          {TIER_LABEL[t]}
        </button>
      ))}
    </div>
  );
}

const LEVEL_COLOR: Record<Tier, string> = { midrange: "text-[#8A6532]", luxury: "text-[#5e431f]", exclusive: "text-[#4b2a6b]" };

// Accommodation card: level label, rounded photo, underlined name. Opens the lodge page when it has one.
function StayCard({ stay, t }: { stay: Stay; t: Tier }) {
  const inner = (
    <>
      <span className={`mb-2.5 block text-[11px] font-semibold tracking-[0.04em] ${LEVEL_COLOR[t]}`}>{TIER_LABEL[t].toUpperCase()}</span>
      <span className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-[#e6dfd3]">
        <Image src={stay.image} alt={stay.name} fill sizes="(min-width:640px) 230px, 45vw" quality={85} className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      </span>
      <span className="mt-2.5 block text-[14px] font-medium leading-snug text-ink underline decoration-gold-light underline-offset-4 transition-colors group-hover:text-[#8A6532] group-hover:decoration-[#8A6532]">
        {stay.name}
      </span>
    </>
  );
  return stay.url ? <Link href={stay.url} className="group block">{inner}</Link> : <div className="group">{inner}</div>;
}

// Day-by-day accordion. Each open day shows its story, then two accommodation options for the selected level.
export function DayPlan({ days }: { days: Itinerary["dayPlan"] }) {
  const { tier } = useItinerary();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const all = open.size === days.length;
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <>
      <div className="mb-3 flex justify-end">
        <button type="button" onClick={() => setOpen(all ? new Set() : new Set(days.map((_, i) => i)))} className="min-h-[44px] text-[13px] font-semibold text-[#8A6532] underline-offset-4 hover:underline">
          {all ? "Collapse all" : "Expand all"}
        </button>
      </div>
      <div className="border-t border-[#e6dfd3]">
        {days.map((d, i) => {
          const on = open.has(i);
          const options = d.stays[tier] ?? [];
          return (
            <div key={d.label} className="border-b border-[#e6dfd3]">
              <h3 className="m-0">
                <button type="button" id={`day-${i}`} aria-expanded={on} aria-controls={`day-panel-${i}`} onClick={() => toggle(i)}
                  className="flex min-h-[44px] w-full items-center gap-5 py-5 text-left text-ink">
                  <span className="w-16 shrink-0 text-[11px] font-semibold tracking-[0.14em] text-[#8A6532]">{d.label.toUpperCase()}</span>
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-serif text-[22px] font-medium leading-[1.15] md:text-[24px]">{d.title}</span>
                    <span className="text-[12px] text-[#6b665e]">{d.location}</span>
                  </span>
                  <span aria-hidden className="text-[22px] text-[#8A6532]">{on ? "−" : "+"}</span>
                </button>
              </h3>
              <div id={`day-panel-${i}`} role="region" aria-labelledby={`day-${i}`} hidden={!on}>
                {/* story on the left, accommodation options in a column on the right (stacked, right-aligned, on smaller screens) */}
                <div className="flex flex-col gap-6 pb-7 md:pl-[84px] min-[1360px]:flex-row min-[1360px]:items-start min-[1360px]:gap-10">
                  <p className="flex-1 text-[15px] leading-[1.75] text-[#2d333c]">{d.text}</p>
                  {options.length > 0 && (
                    <div className="w-full md:ml-auto md:max-w-[400px] min-[1360px]:w-[340px] min-[1360px]:shrink-0">
                      <p className="mb-4 text-[12px] font-semibold tracking-[0.12em] text-[#6b665e]">ACCOMMODATION OPTIONS</p>
                      <div className="grid grid-cols-2 gap-4">
                        {options.map((o, n) => <StayCard key={o.name + n} stay={o} t={tier} />)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
