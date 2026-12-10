// Itinerary types, labels and price rules. No server-only imports, so client components can use this file.
export type Tier = "midrange" | "luxury" | "exclusive";
export const TIERS: Tier[] = ["midrange", "luxury", "exclusive"];
export const TIER_LABEL: Record<Tier, string> = { midrange: "Mid-range", luxury: "Luxury", exclusive: "Exclusive" };
export const TIER_NOTE: Record<Tier, string> = { midrange: "Comfort lodges", luxury: "Premium tented camps", exclusive: "Signature lodges" };

export type Category = "Safari" | "Safari & Beach" | "Kilimanjaro" | "Trekking" | "Zanzibar" | "Beach" | "Honeymoon" | "Family" | "Day trip";
export type Meal = "B" | "L" | "D";
export type Stay = { name: string; image: string; url?: string };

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
  bestMonths: string; // e.g. "July – October"
  months: number[]; // 1–12, for the month filter
  departures: string;
  heroImages: { src: string; alt: string }[];
  overview: string;
  highlights: { title: string; text: string }[];
  route: { place: string; nights: number; transfer: string; lat?: number; lng?: number; flight?: boolean }[];
  dayPlan: {
    label: string; // "Day 1" or "Days 4–5"
    title: string;
    location: string;
    meals: Meal[];
    transfer?: string;
    text: string;
    bullets?: string[];
    stays: Partial<Record<Tier, Stay[]>>; // up to two options per level
  }[];
  rates: { season: string; tier: Tier; perPerson: Record<number, number> }[]; // key = group size; empty = [PRICE]
  greenSeason?: Partial<Record<Tier, number>>;
  childFactor?: number; // child price = adult price × factor; absent = "on request"
  included: string[];
  excluded: string[];
  faqs: { q: string; a: string }[];
  reviews?: { name: string; country: string; month: string; rating: number; text: string; source: string }[];
  relatedSlugs: string[];
  journalSlugs?: string[];
  // true for the three fully-specified brief itineraries (they show [PRICE] placeholders)
  placeholderPrices?: boolean;
};

// ---------- price logic ----------
export const GROUP_SIZES = [1, 2, 4, 6];

// Price per person for a group size: exact rate, else the nearest lower group size; null if none.
export function priceFor(it: Itinerary, tier: Tier, group: number): number | null {
  const r = it.rates.find((x) => x.tier === tier);
  if (!r) return null;
  const sizes = Object.keys(r.perPerson).map(Number).filter((n) => n <= group).sort((a, b) => b - a);
  return sizes.length ? r.perPerson[sizes[0]] : null;
}
// Headline "From": the lowest 2-guest price across tiers (never another group size).
export function fromPrice(it: Itinerary): number | null {
  const p = it.rates.map((r) => r.perPerson[2]).filter((n): n is number => typeof n === "number");
  return p.length ? Math.min(...p) : null;
}
export const tiersOf = (it: Itinerary): Tier[] =>
  TIERS.filter((t) => it.rates.some((r) => r.tier === t) || it.dayPlan.some((d) => d.stays[t]?.length));
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
