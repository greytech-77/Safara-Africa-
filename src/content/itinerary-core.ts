// Itinerary types, labels and price rules. No server-only imports, so client components can use this file.
import { MAIN_OF } from "./tour-taxonomy";
export type Tier = "midrange" | "luxury" | "exclusive";
export const TIERS: Tier[] = ["midrange", "luxury", "exclusive"];
export const TIER_LABEL: Record<Tier, string> = { midrange: "Mid-range", luxury: "Luxury", exclusive: "Exclusive" };
export const TIER_NOTE: Record<Tier, string> = { midrange: "Comfort lodges", luxury: "Premium tented camps", exclusive: "Signature lodges" };

// Comfort level in addresses (?comfort=mid-range) and back. ?tier=midrange from older links still works.
export const COMFORT_PARAM: Partial<Record<Tier, string>> = { midrange: "mid-range", luxury: "luxury" };
export const tierFromParam = (v?: string | null): Tier | null =>
  v === "mid-range" || v === "midrange" ? "midrange" : v === "luxury" ? "luxury" : null;

// Tour groups: how tours are sorted into the travel-style pages, the /tours buttons and breadcrumbs (see tour-taxonomy.ts).
// A tour can be in several. Luxury and Mid-range are never groups: they come from the tour's own comfort levels.
// (The Experiences pages, such as Hot-Air Balloon, are separate: src/content/experiences.ts.)
export type TourGroup = "honeymoon" | "family" | "migration" | "wildlife" | "gorillas" | "treks" | "beach" | "friends";
// href: the page that lists the group, or "" when it has none (the breadcrumb then shows the name without a link)
export const TOUR_GROUPS: { key: TourGroup; label: string; href: string }[] = [
  { key: "honeymoon", label: "Honeymoon", href: "/travel-styles/honeymoons" },
  { key: "family", label: "Family", href: "/travel-styles/family-safaris" },
  { key: "migration", label: "Great Migration", href: "/travel-styles/great-migration" },
  { key: "wildlife", label: "Wildlife & Big Five", href: "/travel-styles/classic-safari" },
  { key: "gorillas", label: "Gorillas & Primates", href: "/travel-styles/gorillas-and-primates" },
  { key: "treks", label: "Climbing & Trekking", href: "" },
  { key: "beach", label: "Zanzibar & Ocean", href: "/experiences/zanzibar-and-ocean" },
  { key: "friends", label: "Friends & Groups", href: "/travel-styles/friends-and-small-groups" },
];
export const TOUR_GROUP_LABEL = Object.fromEntries(TOUR_GROUPS.map((e) => [e.key, e.label])) as Record<TourGroup, string>;
// A tour is a safari when it has game drives or primate treks (not a climb or a beach stay alone).
// Only safaris are listed on the Luxury Safaris and Mid-range Safaris pages.
export const SAFARI_GROUPS: TourGroup[] = ["wildlife", "migration", "gorillas"];
// The one group a tour page names in its breadcrumb and facts: Safari & Beach, else its most specific group
const MAIN_ORDER: TourGroup[] = ["migration", "gorillas", "treks", "beach", "wildlife", "honeymoon", "family", "friends"];
export function mainGroup(it: Pick<Itinerary, "slug" | "groups" | "safariBeach">): { label: string; href: string } {
  if (it.safariBeach) return { label: "Safari & Beach", href: "/travel-styles/safari-and-zanzibar" };
  const key = MAIN_OF[it.slug] ?? MAIN_ORDER.find((e) => it.groups.includes(e))!;
  const { label, href } = TOUR_GROUPS.find((e) => e.key === key)!;
  return { label, href };
}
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
    extraLink?: { label: string; href: string }; // set in itineraries.ts: the experience page for that extra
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
  groups: TourGroup[];
  safari: boolean; // has game drives or primate treks
  safariBeach: boolean; // a safari that ends on the beach (the Safari & Beach page)
  private: boolean; // own vehicle and guide; false when game drives are shared
  comfortLevels: ComfortLevel[]; // the levels this tour really has, Mid-range first
  extras: { label: string; href: string }[]; // live experience pages that are an optional extra on this tour
};
// An itinerary as written, before itineraries.ts adds the grouping fields above
export type ItineraryDraft = Omit<Itinerary, "groups" | "safari" | "safariBeach" | "private" | "comfortLevels" | "extras">;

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
