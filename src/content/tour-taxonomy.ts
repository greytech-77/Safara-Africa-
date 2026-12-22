// How each tour is found: its experiences (several allowed), whether it is a safari and beach trip, and whether it is
// fully private. Comfort levels (Mid-range / Luxury) are not set here: they come from each tour's own lodges and prices
// (see comfortLevelsOf in itinerary-core.ts). Every live tour needs at least one experience, or the build stops.
import type { TourGroup } from "./itinerary-core";

// Each list is taken from what the tour itself says: its tags, its "ideal for" list, its route and its days.
// Honeymoon, Family and Friends only where the tour says so. TO ADD (owner): those labels for the other tours,
// once you know who they suit.
const BY_GROUP: Record<TourGroup, string[]> = {
  honeymoon: [
    "northern-circuit-classic-7-days", // "Couples, families and small groups"
    "serengeti-ngorongoro-4-days", // "Couples and small groups"
    "tanzania-luxury", // Honeymoon tag
    "kenya-samburu-mara-fly-in", // "Honeymooners"
    "safari-and-zanzibar-11-days", // Honeymoon tag
    "honeymoon-bush-and-beach-10-days", // a honeymoon itinerary
    "rwanda-gorilla-trek", // "Couples short on time"
    "zanzibar-beach-escape", // Honeymoon Safari tag
  ],
  family: [
    "northern-circuit-classic-7-days", // Family Safari tag
    "tarangire-serengeti-ngorongoro-5-days", // "Families who want variety without long days"
    "tanzania-luxury", // Family Safari tag
    "kenya-mara-amboseli", // "Families"
    "great-migration-central-serengeti-8-days", // "Families"
    "safari-and-zanzibar-11-days", // Family Safari tag
    "usambara-village-walk", // "Easy walkers and families"
    "zanzibar-beach-escape", // "Families"
  ],
  migration: [
    "great-migration-river-crossings-9-days", "great-migration-calving-8-days", "great-migration-central-serengeti-8-days", "migration-safari-8-days",
    "great-migration-and-zanzibar-12-days",
    "kenya-mara-amboseli", // "Travellers visiting during the river crossings"; herds in Maasai Mara July to October
  ],
  // every game-drive safari in Tanzania and Kenya
  wildlife: [
    "northern-circuit-classic-7-days", "tarangire-manyara-ngorongoro-3-days", "serengeti-ngorongoro-4-days", "tarangire-serengeti-ngorongoro-5-days",
    "zanzibar-nyerere-fly-in", "tanzania-luxury", "kenya-mara-amboseli", "kenya-samburu-mara-fly-in",
    "great-migration-river-crossings-9-days", "great-migration-calving-8-days", "great-migration-central-serengeti-8-days", "migration-safari-8-days",
    "safari-and-zanzibar-11-days", "great-migration-and-zanzibar-12-days", "honeymoon-bush-and-beach-10-days", "tanzania-fly-in",
  ],
  gorillas: ["uganda-gorillas-chimps", "rwanda-gorilla-trek", "rwanda-primates-akagera"],
  treks: ["kilimanjaro-machame-7-days", "kilimanjaro-lemosho-8-days", "kilimanjaro-marangu-6-days", "mount-meru-4-days", "ol-doinyo-lengai-natron", "usambara-village-walk"],
  beach: ["zanzibar-beach-escape", "mafia-whale-sharks", "pemba-island-escape"],
  friends: [
    "northern-circuit-classic-7-days", // "small groups"
    "serengeti-ngorongoro-4-days", // "small groups"
    "kilimanjaro-machame-7-days", // "Small groups of friends and charity climbers"
  ],
};
export const GROUPS_OF: Record<string, TourGroup[]> = {};
for (const [e, slugs] of Object.entries(BY_GROUP) as [TourGroup, string[]][]) for (const s of slugs) (GROUPS_OF[s] ??= []).push(e);

// The group a tour page names in its breadcrumb, where the usual choice (see mainGroup) would mislead
export const MAIN_OF: Record<string, TourGroup> = { "kenya-mara-amboseli": "wildlife" }; // a three-park trip that also suits the crossings

// Safaris that end on the beach: the Safari & Beach page and filter
export const SAFARI_AND_BEACH = new Set(["safari-and-zanzibar-11-days", "great-migration-and-zanzibar-12-days", "honeymoon-bush-and-beach-10-days", "tanzania-fly-in"]);

// Tours whose game drives are shared with other guests at the camps (a private vehicle is on request),
// so their cards do not say "Private". Every other tour has its own vehicle and guide.
export const SHARED_GAME_DRIVES = new Set(["tanzania-fly-in", "kenya-samburu-mara-fly-in"]);
