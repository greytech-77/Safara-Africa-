// Journeys, generated from the content of the existing Safara site (src/content/data/tours.json).
// Edit the JSON to change prices, itineraries or inclusions.
import data from "./data/tours.json";
import { publish } from "./site";

export type TripType = "Safari" | "Trek" | "Beach" | "Safari & beach" | "Day trip";
export type Country = "Tanzania" | "Kenya" | "Uganda" | "Rwanda";

export type ItineraryDay = {
  day: number;
  title: string;
  lead: string;
  body: string;
  caption?: string;
  stay?: string;
  tip?: string;
  addon?: string;
  meta?: string;
  activities?: string[];
  stats?: Record<string, string>;
};

export type Tour = {
  slug: string;
  title: string;
  days: number;
  nights: number;
  type: TripType;
  style: string;
  country: Country;
  tags: string[];
  route: string[];
  price: number;
  image: string;
  featured?: boolean;
  summary: string;
  incSummary?: string | null;
  highlights: string[];
  idealFor: string[];
  why: string[];
  bestTime?: string | null;
  season?: string | null;
  start?: string;
  end?: string;
  stays: { name: string; place: string; kind: string; nights: number }[];
  itinerary: ItineraryDay[];
  includes: string[];
  excludes: string[];
};

// What visitors can see is decided by `publish` in src/content/site.ts. price 0 means "Price on request".
export const tours: Tour[] = (data as Tour[])
  .filter((t) => publish.countries.includes(t.country) && !publish.heldTours.includes(t.slug))
  .map((t) => (publish.priceOnRequest.includes(t.slug) ? { ...t, price: 0 } : t));
export const isHeldTour = (slug: string) => (data as Tour[]).some((t) => t.slug === slug) && !tours.some((t) => t.slug === slug);
export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
export const featuredTours = tours.filter((t) => t.featured);
export const toursFor = (place: string) =>
  tours.filter((t) => t.country === place || t.route.some((r) => r.toLowerCase().includes(place.toLowerCase())) || t.tags.includes(place));
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
// "7 days · from $1,700 per person" / "10 days · price on request"
export const tourMeta = (t: Pick<Tour, "days" | "price">) =>
  `${t.days} ${t.days === 1 ? "day" : "days"} · ${t.price > 0 ? `from ${usd(t.price)} per person` : "price on request"}`;
// featured first, then by price, with "on request" trips last
export const byPrice = (a: Tour, b: Tour) =>
  Number(!!b.featured) - Number(!!a.featured) || (a.price || Infinity) - (b.price || Infinity) || 0;
