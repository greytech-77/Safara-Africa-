// Which trip cards each page shows. Every page uses the same card (ItineraryCardView), placed straight after its introduction.
import { getItinerary, itineraries, toItineraryCard, type Itinerary, type ItineraryCard } from "./itineraries";
import { publish } from "./site";
import { styleTours, type StyleSlug } from "./style-pages";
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

export function tripsForStyle(slug: StyleSlug): ItineraryCard[] {
  const also = extra.filter((it) => (slug === "honeymoons" ? it.category === "Honeymoon" : slug === "great-migration" ? /migration/i.test(it.slug) : false));
  return cards([...also, ...styleTours(slug)]);
}
