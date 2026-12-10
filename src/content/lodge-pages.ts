// Helpers for the lodge pages: which destination a lodge is in, which journeys stay there, nearby lodges.
import { destinations, matchFor, type Place } from "./destinations";
import { lodges, type Lodge } from "./lodges";
import { tours } from "./tours";

// Same matching as the destination pages' "Where to stay" section, so links in both directions agree.
const inPlace = (l: Lodge, d: Place) => (l.park ?? "").includes(d.name.replace(" Crater", "")) || l.area.includes(matchFor(d));

export const lodgeDestination = (l: Lodge) => destinations.find((d) => d.kind !== "country" && inPlace(l, d));
export const countryDestination = (country: string) => destinations.find((d) => d.kind === "country" && d.name === country);

// Every journey whose itinerary stays at this lodge (journeys without a price are hidden)
export const lodgeTours = (l: Lodge) => tours.filter((t) => t.price > 0 && t.stays?.some((s) => s.name === l.name));

// Three nearby lodges: same park first, then the same country
export function nearbyLodges(l: Lodge, n = 3) {
  const others = lodges.filter((o) => o.slug !== l.slug);
  const samePark = others.filter((o) => o.park && o.park === l.park);
  const sameCountry = others.filter((o) => o.country === l.country && !samePark.includes(o));
  return [...samePark, ...sameCountry].slice(0, n);
}

// Destinations that have at least one lodge (for "Or browse by destination")
export const destinationsWithLodges = () => destinations.filter((d) => d.kind !== "country" && lodges.some((l) => inPlace(l, d)));

export const countrySlug = (country: string) => country.toLowerCase();
