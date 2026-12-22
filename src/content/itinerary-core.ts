// Itinerary types, labels and price rules. No server-only imports, so client components can use this file.
export type Tier = "midrange" | "luxury" | "exclusive";
export const TIERS: Tier[] = ["midrange", "luxury", "exclusive"];
export const TIER_LABEL: Record<Tier, string> = { midrange: "Mid-range", luxury: "Luxury", exclusive: "Exclusive" };
export const TIER_NOTE: Record<Tier, string> = { midrange: "Comfort lodges", luxury: "Premium tented camps", exclusive: "Signature lodges" };

// Comfort level in addresses (?comfort=mid-range) and back. ?tier=midrange from older links still works.
export const COMFORT_PARAM: Partial<Record<Tier, string>> = { midrange: "mid-range", luxury: "luxury" };
export const tierFromParam = (v?: string | null): Tier | null =>
  v === "mid-range" || v === "midrange" ? "midrange" : v === "luxury" ? "luxury" : null;

// How tours are grouped across the site: one trip type each, and who they suit (any of three).
// Luxury is a comfort level of a tour, never a trip type.
export type TripType = "wildlife" | "migration" | "safari-beach" | "gorillas" | "treks" | "beach";
export const TRIP_TYPES: { key: TripType; label: string }[] = [
  { key: "wildlife", label: "Wildlife" },
  { key: "migration", label: "Great Migration" },
  { key: "safari-beach", label: "Safari & Beach" },
  { key: "gorillas", label: "Gorillas & Primates" },
  { key: "treks", label: "Kilimanjaro & Treks" },
  { key: "beach", label: "Beach" },
];
export const TRIP_TYPE_LABEL = Object.fromEntries(TRIP_TYPES.map((t) => [t.key, t.label])) as Record<TripType, string>;
export type Traveller = "couples" | "family" | "friends";
export const TRAVELLERS: { key: Traveller; label: string }[] = [
  { key: "couples", label: "Couples" },
  { key: "family", label: "Family" },
  { key: "friends", label: "Friends & groups" },
];
// A comfort level a tour offers: its lodges (by name, in order) and its 2-guest price, or null for "on request".
export type ComfortLevel = { tier: Tier; price: number | null; lodges: string[] };

export type Category = "Safari" | "Safari & Beach" | "Kilimanjaro" | "Trekking" | "Zanzibar" | "Beach" | "Honeymoon" | "Family" | "Day trip";
export type Meal = "B" | "L" | "D";
export type Stay = { name: string; image?: string; url?: string }; // image: only a photo of the place to stay itself

export type Itinerary = {
  slug: string;
  title: string;
  titleAccent?: string; // italic part of the H1
  seoTitle: string;
  metaDescription: string;
  category: Category;
  country: string;
  days: number;
  nights: number;
  bestMonths: string; // e.g. "July–October" (en dash; Sections.tsx keeps a range on one line)
  months: number[]; // 1-12, for the month filter
  departures: string;
  heroImages: { src: string; alt: string }[];
  overview: string;
  highlights: { title: string; text: string }[];
  route: { place: string; nights: number; transfer: string; lat?: number; lng?: number; flight?: boolean }[];
  dayPlan: {
    label: string; // "Day 1" or "Days 4-5"
    title: string;
    location: string;
    meals: Meal[];
    transfer?: string;
    text: string; // the whole story of the day, lead sentence included
    lead?: string; // its first sentence, shown larger
    tip?: string;
    extra?: string; // an optional activity you can add
    bullets?: string[];
    stays: Partial<Record<Tier, Stay[]>>; // up to two options per level
  }[];
  rates: { season: string; tier: Tier; perPerson: Record<number, number> }[]; // key = group size; empty = "Price on request"
  greenSeason?: Partial<Record<Tier, number>>;
  childFactor?: number; // child price = adult price × factor; absent = "on request"
  included: string[];
  excluded: string[];
  faqs: { q: string; a: string }[];
  reviews?: { name: string; country: string; month: string; rating: number; text: string; source: string }[];
  relatedSlugs: string[];
  journalSlugs?: string[];
  // set for every tour in itineraries.ts (tour-taxonomy.ts and the tour's own lodges and prices)
  tripType: TripType;
  travellers: Traveller[];
  private: boolean; // own vehicle and guide; false when game drives are shared
  comfortLevels: ComfortLevel[]; // the levels this tour really has, Mid-range first
};
// An itinerary as written, before itineraries.ts adds the grouping fields above
export type ItineraryDraft = Omit<Itinerary, "tripType" | "travellers" | "private" | "comfortLevels">;

// ---------- price logic ----------
export const GROUP_SIZES = [1, 2, 4, 6];

// Price per person for a group size. Only an exact rate counts: a 2-guest price is never shown to a group of 1 or 6.
export function priceFor(it: Itinerary, tier: Tier, group: number): number | null {
  return it.rates.find((x) => x.tier === tier)?.perPerson[group] ?? null;
}
// Headline "From": the lowest 2-guest price across tiers (never another group size).
export function fromPrice(it: Itinerary): number | null {
  const p = it.rates.map((r) => r.perPerson[2]).filter((n): n is number => typeof n === "number");
  return p.length ? Math.min(...p) : null;
}
// The comfort levels a tour offers (see comfortLevels)
export const tiersOf = (it: Itinerary): Tier[] => it.comfortLevels.map((l) => l.tier);
// A level exists only when the tour has lodges for it or a price at it
export function comfortLevelsOf(it: ItineraryDraft): ComfortLevel[] {
  return TIERS.flatMap((tier) => {
    const lodges = [...new Set(it.dayPlan.flatMap((d) => (d.stays[tier] ?? []).map((s) => s.name)))];
    const price = it.rates.find((r) => r.tier === tier)?.perPerson[2] ?? null;
    return lodges.length || price !== null ? [{ tier, price, lodges }] : [];
  });
}
// Group sizes that have at least one real rate (the price table only shows these columns)
export const pricedSizes = (it: Itinerary) => GROUP_SIZES.filter((g) => it.rates.some((r) => typeof r.perPerson[g] === "number"));
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
