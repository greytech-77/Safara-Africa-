// Journeys, generated from the content of the existing Safara site (src/content/data/tours.json).
// Edit the JSON to change prices, itineraries or inclusions.
import data from "./data/tours.json";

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

export const tours = data as Tour[];
export const getTour = (slug: string) => tours.find((t) => t.slug === slug);
export const featuredTours = tours.filter((t) => t.featured);
export const toursFor = (place: string) =>
  tours.filter((t) => t.country === place || t.route.some((r) => r.toLowerCase().includes(place.toLowerCase())) || t.tags.includes(place));
export const usd = (n: number) => "$" + n.toLocaleString("en-US");
