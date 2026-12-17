"use client";
import { Check } from "lucide-react";
import { TIER_LABEL, usd, type Itinerary, type Tier } from "@/content/itinerary-core";
import { useItinerary } from "./ItineraryState";

// "Kibo Palace Hotel, Tarangire Safari Lodge and 4 more": the first choice for each stop at this level.
function campsAt(it: Itinerary, tier: Tier): string {
  if (it.category === "Kilimanjaro" || it.category === "Trekking") return ""; // nights on a trek are at fixed camps, not a choice
  const names = [...new Set(it.dayPlan.flatMap((d) => d.stays[tier]?.[0]?.name ?? []))];
  if (names.length <= 2) return names.join(" and ");
  return `${names.slice(0, 2).join(", ")} and ${names.length - 2} more`;
}

// The price at each comfort level. With two levels they are a choice, shared with the day plan and the booking form.
export default function PriceOptions({ size }: { size?: number }) {
  const { it, tiers, tier, setTier } = useItinerary();
  return (
    <div role={tiers.length > 1 ? "group" : undefined} aria-label={tiers.length > 1 ? "Comfort level and price" : undefined} className={`grid gap-3 ${tiers.length > 1 ? "sm:grid-cols-2" : ""}`}>
      {tiers.map((t) => {
        const price = size ? it.rates.find((r) => r.tier === t)?.perPerson[size] : undefined;
        const camps = campsAt(it, t);
        const choice = tiers.length > 1;
        const on = choice && t === tier;
        const inner = (
          <>
            <span className="flex items-center justify-between gap-4">
              <span className="text-[15px] font-medium text-ink">{TIER_LABEL[t]}</span>
              {choice && (
                <span aria-hidden className={`grid size-[22px] shrink-0 place-items-center rounded-full border transition-colors ${on ? "border-gold bg-gold text-white" : "border-line-strong bg-white text-transparent group-hover:border-gold"}`}><Check strokeWidth={2.5} className="size-3.5" /></span>
              )}
            </span>
            <span className="mt-2 block text-[14px] text-stone">
              {typeof price === "number"
                ? <><strong className="text-[30px] font-semibold leading-none text-ink">{usd(price)}</strong> <span className="whitespace-nowrap">per person</span></>
                : <strong className="text-[22px] font-semibold leading-[30px] text-ink">Price on request</strong>}
            </span>
            {camps && <span className="mt-2.5 block text-[14px] leading-snug text-stone">Stay at {camps}</span>}
          </>
        );
                return choice
          ? <button key={t} type="button" aria-pressed={on} onClick={() => setTier(t)} className={`group flex flex-col rounded-[2px] border p-5 text-left transition-[border-color,box-shadow] duration-200 ${on ? "border-gold bg-linen shadow-[inset_0_0_0_1px_var(--color-gold)]" : "border-line-strong bg-white hover:border-gold"}`}>{inner}</button>
          : <div key={t}>{inner}</div>;
      })}
    </div>
  );
}
