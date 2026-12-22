// Which trip cards each page shows. Every page uses the same card (ItineraryCardView), placed straight after its introduction.
import { fromPrice, getItinerary, itineraries, toItineraryCard, type Itinerary, type ItineraryCard } from "./itineraries";
import { publish } from "./site";
import type { StyleSlug } from "./style-pages";
import type { TourGroup, Tier } from "./itinerary-core";
import { byPrice, tours, toursFor, type Tour } from "./tours";

const cards = (list: { slug: string }[]): ItineraryCard[] =>
  [...new Set(list.map((t) => t.slug))].map(getItinerary).filter((it): it is Itinerary => !!it).map(toItineraryCard);

// itineraries written straight for this site (src/content/itinerary-data.ts), which are not in tours.json
const isTour = new Set(tours.map((t) => t.slug));
const extra = itineraries.filter((it) => !isTour.has(it.slug));

// A mix for general pages: two from Tanzania, then one from each other country, then more from Tanzania
export function popularTrips(n = 6): ItineraryCard[] {
  const home = publish.countries[0];
  const main = tours.filter((t) => t.country === home).sort(byPrice);
  const others = publish.countries.slice(1).flatMap((c) => tours.filter((t) => t.country === c).sort(byPrice)[0] ?? []);
  return cards([...main.slice(0, 2), ...others, ...main.slice(2)].slice(0, n));
}

const countryTrips = (country: string) => [...tours.filter((t) => t.country === country).sort(byPrice), ...extra.filter((it) => it.country === country)];

// Trips that go to a place; when there are none yet, trips in the same country (exact is then false)
export function tripsForPlace(key: string, country: string): { cards: ItineraryCard[]; exact: boolean } {
  const k = key.toLowerCase();
  const own = cards([...toursFor(key).sort(byPrice), ...extra.filter((it) => it.route.some((r) => r.place.toLowerCase().includes(k)))]);
  return own.length ? { cards: own, exact: true } : { cards: cards(countryTrips(country)).slice(0, 8), exact: false };
}

export const tripsForTours = (list: Tour[]) => cards(list);

// The tours on each travel-style page, from the same grouping as the /tours filters (tour-taxonomy.ts and each tour's
// comfort levels), so a page always lists every tour that fits and nothing has to be picked by hand.
// Luxury Safaris and Mid-range Safaris list every safari (game drives or primates) that has that level.
const has = (e: TourGroup) => (it: Itinerary) => it.groups.includes(e);
const level = (t: Tier) => (it: Itinerary) => it.safari && it.comfortLevels.some((l) => l.tier === t);
const STYLE_MATCH: Record<StyleSlug, (it: Itinerary) => boolean> = {
  "safari-and-zanzibar": (it) => it.safariBeach,
  honeymoons: has("honeymoon"),
  "private-luxury": level("luxury"),
  "mid-range": level("midrange"),
  "family-safaris": has("family"),
  "great-migration": has("migration"),
  "classic-safari": has("wildlife"),
  "gorillas-and-primates": has("gorillas"),
  "friends-and-small-groups": has("friends"),
};
// The comfort level a style page is about: its cards lead with that level and open the trip with it selected
export const STYLE_COMFORT: Partial<Record<StyleSlug, Tier>> = { "private-luxury": "luxury", "mid-range": "midrange" };

// sorted by price (the page's own level on the comfort pages), trips on request last
export function tripsForStyle(slug: StyleSlug): ItineraryCard[] {
  const tier = STYLE_COMFORT[slug];
  const price = (it: Itinerary) => (tier ? it.comfortLevels.find((l) => l.tier === tier)?.price ?? null : fromPrice(it));
  return itineraries
    .filter(STYLE_MATCH[slug])
    .sort((a, b) => Number(price(a) === null) - Number(price(b) === null) || (price(a) ?? 0) - (price(b) ?? 0) || a.days - b.days)
    .map(toItineraryCard);
}
