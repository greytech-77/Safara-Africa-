"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Itinerary, Tier } from "@/content/itinerary-core";
import { priceFor, TIER_LABEL } from "@/content/itinerary-core";
import { track } from "@/lib/track";

// Shared state for an itinerary page: the accommodation tier (mirrored to ?tier=) and the number of guests.
// The tier switch, day plan, booking sidebar and mobile bar all read from here.
type State = {
  it: Itinerary;
  tiers: Tier[];
  tier: Tier;
  setTier: (t: Tier) => void;
  adults: number;
  kids: number;
  setAdults: (n: number) => void;
  setKids: (n: number) => void;
};
const Ctx = createContext<State | null>(null);
export const useItinerary = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useItinerary must be used inside <ItineraryState>");
  return c;
};

export default function ItineraryState({ it, tiers, defaultTier, children }: { it: Itinerary; tiers: Tier[]; defaultTier: Tier; children: React.ReactNode }) {
  const [tier, setTierState] = useState<Tier>(defaultTier);
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);

  // read ?tier= on load; record the page view
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tier") as Tier | null;
    if (q && tiers.includes(q)) setTierState(q);
    track("itinerary_view", { slug: it.slug });
  }, [it.slug, tiers]);

  const setTier = useCallback((t: Tier) => {
    setTierState(t);
    const url = new URL(window.location.href);
    url.searchParams.set("tier", t);
    window.history.replaceState(null, "", url);
    track("tier_change", { slug: it.slug, tier: t });
  }, [it.slug]);

  return <Ctx.Provider value={{ it, tiers, tier, setTier, adults, kids, setAdults, setKids }}>{children}</Ctx.Provider>;
}

// Live price for the current selection. Children use childFactor when the data has one.
export function useQuote() {
  const { it, tier, adults, kids } = useItinerary();
  const group = adults + kids;
  const pp = priceFor(it, tier, group);
  const childPP = pp !== null && it.childFactor ? Math.round(pp * it.childFactor) : null;
  const total = pp === null ? null : pp * adults + (kids ? (childPP ?? 0) * kids : 0);
  const childOnRequest = kids > 0 && childPP === null;
  const summary = `${TIER_LABEL[tier]} level · ${adults} adult${adults > 1 ? "s" : ""}${kids ? ` + ${kids} child${kids > 1 ? "ren" : ""}` : ""}`;
  return { pp, total, group, childOnRequest, summary, placeholder: !!it.placeholderPrices };
}
