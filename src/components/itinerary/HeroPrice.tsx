"use client";
import { priceFor, TIER_LABEL, usd } from "@/content/itinerary-core";
import { useItinerary } from "./ItineraryState";
import { TierSwitch } from "./TierAndDays";

// The top of a trip page: the comfort level beside the price. Two levels: the page's main switch (id="comfort").
// One level: its name as a label. The price is always the chosen level's own 2-guest price, or "Price on request"
// when that level has none: never the other level's price.
export default function HeroPrice() {
  const { it, tier, tiers } = useItinerary();
  const pp = priceFor(it, tier, 2); // the headline price, whatever group size is set in the form
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <p aria-live="polite" className="text-[14px] leading-tight text-stone">
        {pp === null ? (
          <>{tiers.length > 1 ? `${TIER_LABEL[tier]} price` : "Price"}<span className="mt-1 block text-[24px] font-semibold leading-none text-ink">On request</span></>
        ) : (
          <>{tiers.length > 1 ? `${TIER_LABEL[tier]} from` : "From"}<span className="mt-1 block whitespace-nowrap"><span className="text-[32px] font-semibold leading-none text-ink">{usd(pp)}</span> per person</span></>
        )}
      </p>
      <TierSwitch id="comfort" label />
    </div>
  );
}
