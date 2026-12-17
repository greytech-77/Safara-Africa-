// Parks, mountains, islands and countries, from the existing Safara site (src/content/data/places.json).
import data from "./data/places.json";
import { publish } from "./site";
import { destinationExtras, type DestinationExtras } from "./destination-extras";

export type Place = DestinationExtras & {
  slug: string;
  kind: "park" | "beach" | "trek" | "country";
  name: string;
  country: string;
  region: string;
  tagline?: string;
  teaser: string;
  image: string;
  // optional local hero photo (public/...), used only for the page hero; cards and rails keep `image`
  heroImage?: string;
  intro: string[];
  facts?: string[][];
  special?: string[];
  suits?: string;
  when?: string[];
  dry?: string;
  dryBest?: string;
  green?: string;
  greenBest?: string;
  wildlife?: string[];
  alsoSee?: string;
  doThings?: string[];
  months?: string[];
  options?: string[][];
  pack?: string[];
  faqs?: string[][];
  experiences?: string[][];
};

// places.json plus the optional extras in destination-extras.ts, for the countries in `publish` (src/content/site.ts)
const live = (p: Place) => publish.countries.includes(p.country);
const raw: Record<string, Place> = Object.fromEntries(
  Object.entries(data as Record<string, Place>).map(([slug, p]) => [slug, { ...p, ...destinationExtras[slug] }]),
);

// Words used to find related journeys and lodges for each place
const MATCH: Record<string, string> = {
  "lake-manyara": "Manyara", "maasai-mara": "Maasai Mara", "ol-doinyo-lengai": "Natron", usambara: "Lushoto",
  "mount-meru": "Meru", "lake-nakuru": "Nakuru", "nairobi-national-park": "Nairobi", ngorongoro: "Ngorongoro",
  "arusha-national-park": "Arusha National Park", "queen-elizabeth": "Queen Elizabeth", "murchison-falls": "Murchison",
  "lake-bunyonyi": "Bunyonyi", "lake-kivu": "Kivu", kilimanjaro: "Kilimanjaro", mafia: "Mafia", pemba: "Pemba",
};
export const matchFor = (p: Place) => MATCH[p.slug] ?? (p.kind === "country" ? p.country : p.name.replace(/ National Park| Crater| Forest| Island| Impenetrable/g, ""));

const ORDER = ["serengeti", "ngorongoro", "tarangire", "lake-manyara", "arusha-national-park", "mkomazi", "nyerere", "ruaha", "mikumi", "saadani", "mahale",
  "kilimanjaro", "mount-meru", "ol-doinyo-lengai", "usambara", "zanzibar", "pemba", "mafia", "thanda",
  "tanzania", "kenya", "maasai-mara", "amboseli", "samburu", "lake-nakuru", "tsavo", "nairobi-national-park",
  "uganda", "bwindi", "kibale", "queen-elizabeth", "murchison-falls", "lake-bunyonyi",
  "rwanda", "volcanoes", "nyungwe", "akagera", "lake-kivu"];

export const destinations: Place[] = ORDER.filter((s) => raw[s] && live(raw[s])).map((s) => raw[s]);
export const getDestination = (slug: string): Place | undefined => (raw[slug] && live(raw[slug]) ? raw[slug] : undefined);
export const isHeldDestination = (slug: string) => !!raw[slug] && !live(raw[slug]);
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const REGIONS = ["Northern Circuit", "Southern Circuit", "Western Tanzania", "Mountains", "Coast & islands"] as const;
