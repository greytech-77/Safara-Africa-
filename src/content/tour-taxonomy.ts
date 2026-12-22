// How each tour is found: its trip type, who it suits, and whether it is fully private.
// Comfort levels (Mid-range / Luxury) are not set here: they come from each tour's own lodges and prices
// (see comfortLevelsOf in itineraries.ts). Every live tour must have a trip type, or the build stops.
import type { Traveller, TripType } from "./itinerary-core";

// Exactly one trip type per tour.
const BY_TYPE: Record<TripType, string[]> = {
  wildlife: [
    "northern-circuit-classic-7-days", "tarangire-manyara-ngorongoro-3-days", "serengeti-ngorongoro-4-days", "tarangire-serengeti-ngorongoro-5-days",
    "zanzibar-nyerere-fly-in", "tanzania-luxury", "kenya-mara-amboseli", "kenya-samburu-mara-fly-in",
  ],
  migration: ["great-migration-river-crossings-9-days", "great-migration-calving-8-days", "great-migration-central-serengeti-8-days", "migration-safari-8-days"],
  "safari-beach": ["safari-and-zanzibar-11-days", "great-migration-and-zanzibar-12-days", "honeymoon-bush-and-beach-10-days", "tanzania-fly-in"],
  gorillas: ["uganda-gorillas-chimps", "rwanda-gorilla-trek", "rwanda-primates-akagera"],
  treks: ["kilimanjaro-machame-7-days", "kilimanjaro-lemosho-8-days", "kilimanjaro-marangu-6-days", "mount-meru-4-days", "ol-doinyo-lengai-natron", "usambara-village-walk"],
  beach: ["zanzibar-beach-escape", "mafia-whale-sharks", "pemba-island-escape"],
};
export const TRIP_TYPE_OF: Record<string, TripType> = Object.fromEntries(
  (Object.entries(BY_TYPE) as [TripType, string[]][]).flatMap(([type, slugs]) => slugs.map((s) => [s, type])),
);

// Who a tour suits, taken only from what the tour itself says (its tags and "ideal for" list).
// A tour that says nothing about it has no label, and does not appear on the Honeymoon, Family or Friends pages.
// TO ADD (owner): labels for the tours not listed here, once you know who they suit.
export const TRAVELLERS_OF: Record<string, Traveller[]> = {
  "northern-circuit-classic-7-days": ["couples", "family", "friends"], // "Couples, families and small groups", Family Safari tag
  "serengeti-ngorongoro-4-days": ["couples", "friends"], // "Couples and small groups"
  "tarangire-serengeti-ngorongoro-5-days": ["family"], // "Families who want variety without long days"
  "tanzania-luxury": ["couples", "family"], // Honeymoon and Family Safari tags
  "kenya-mara-amboseli": ["family"], // "Families"
  "kenya-samburu-mara-fly-in": ["couples"], // "Honeymooners"
  "great-migration-central-serengeti-8-days": ["family"], // "Families"
  "safari-and-zanzibar-11-days": ["couples", "family"], // Honeymoon and Family Safari tags
  "honeymoon-bush-and-beach-10-days": ["couples"], // a honeymoon itinerary
  "rwanda-gorilla-trek": ["couples"], // "Couples short on time"
  "kilimanjaro-machame-7-days": ["friends"], // "Small groups of friends and charity climbers"
  "usambara-village-walk": ["family"], // "Easy walkers and families"
  "zanzibar-beach-escape": ["couples", "family"], // Honeymoon Safari tag, "Families"
};

// Tours whose game drives are shared with other guests at the camps (a private vehicle is on request),
// so their cards do not say "Private". Every other tour has its own vehicle and guide.
export const SHARED_GAME_DRIVES = new Set(["tanzania-fly-in", "kenya-samburu-mara-fly-in"]);
