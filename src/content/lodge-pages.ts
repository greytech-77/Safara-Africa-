// Helpers for the lodge pages: which destination a lodge is in, which journeys stay there, nearby lodges.
import { destinations, matchFor, type Place } from "./destinations";
import { lodgePhotos, lodges, type Lodge } from "./lodges";
import { tours } from "./tours";
import { highlightsFor } from "./place-structure";
import { img } from "./site";

// The six photos of a lodge page’s "A glimpse of" grid. For now most lodges have one photo of their own, so the grid is
// filled with photos of the lodge’s park or area (from its destination page), then repeated until there are six.
// Replace this with the lodge’s own photos (allPhotos in lodge-details.ts) as they come in.
export const GLIMPSE = 6;
export function glimpsePhotos(l: Lodge) {
  const own = lodgePhotos(l);
  const d = lodgeDestination(l) ?? countryDestination(l.country);
  const area = d
    ? [
        ...(d.heroImage ? [{ image: d.heroImage, alt: `${d.name}` }] : []),
        ...highlightsFor(d).items.map((h) => ({ image: h.image, alt: h.imageAlt })),
        { image: img(d.image), alt: d.name },
      ]
    : [];
  const unique = [...new Map([...own, ...area].map((p) => [p.image, p])).values()];
  return Array.from({ length: GLIMPSE }, (_, i) => unique[i % unique.length]);
}

// Same matching as the destination pages' "Where to stay" section, so links in both directions agree.
const inPlace = (l: Lodge, d: Place) => (l.park ?? "").includes(d.name.replace(" Crater", "")) || l.area.includes(matchFor(d));

export const lodgeDestination = (l: Lodge) => destinations.find((d) => d.kind !== "country" && inPlace(l, d));
export const countryDestination = (country: string) => destinations.find((d) => d.kind === "country" && d.name === country);

// Every journey whose itinerary stays at this lodge
export const lodgeTours = (l: Lodge) => tours.filter((t) => t.stays?.some((s) => s.name === l.name));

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
