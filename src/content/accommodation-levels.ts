// WHERE YOU STAY, BY LEVEL
// The accommodation shown for each day of an itinerary when the visitor picks "Mid-range" or "Luxury".
// One row per area. The first row whose `area` matches the day's location is used.
//
// For each level give one option or two (as a list: [option1, option2]). Each option is either:
//   lodge: "<slug>"   -> a lodge from src/content/data/lodges.json (its name, photo and page are used), or
//   name: "<text>"    -> a camp without its own page yet (optionally add image: "/images/..." and url: "/lodges/...").
// Days show up to two real options per level: these first, then the tour's own camp, then other camps the tours use in the area.
//
// TODO (owner): fill in your mid-range and luxury lists below.

export type LevelEntry = { lodge?: string; name?: string; image?: string; url?: string };
export type AreaLevels = { area: RegExp; midrange?: LevelEntry | LevelEntry[]; luxury?: LevelEntry | LevelEntry[] };

export const ACCOMMODATION_LEVELS: AreaLevels[] = [
  // ---- Tanzania ----
  { area: /arusha/i, midrange: undefined, luxury: undefined },
  { area: /karatu|highlands/i, luxury: { lodge: "gibbs-farm" } },
  { area: /ngorongoro|crater/i, luxury: { lodge: "andbeyond-ngorongoro-crater-lodge" } },
  { area: /tarangire/i, luxury: { lodge: "tarangire-treetops" } },
  { area: /northern serengeti|kogatende|mara river/i, midrange: undefined, luxury: undefined },
  { area: /ndutu|southern serengeti/i, midrange: undefined, luxury: undefined },
  { area: /central serengeti|seronera|^serengeti/i, luxury: { lodge: "four-seasons-safari-lodge-serengeti" } },
  { area: /zanzibar|stone town/i, midrange: undefined, luxury: undefined },
  // ---- Kenya ----
  { area: /maasai mara|masai mara/i, luxury: { lodge: "angama-mara" } },
  { area: /amboseli/i, luxury: { lodge: "tortilis-camp" } },
  { area: /nairobi/i, luxury: { lodge: "giraffe-manor" } },
  { area: /samburu/i, luxury: { lodge: "saruni-samburu" } },
  // ---- Uganda ----
  { area: /bwindi/i, luxury: [{ lodge: "clouds-mountain-gorilla-lodge" }, { lodge: "bwindi-lodge" }] },
  { area: /queen elizabeth/i, luxury: { lodge: "kyambura-gorge-lodge" } },
  { area: /kibale/i, luxury: { lodge: "primate-lodge-kibale" } },
  // ---- Rwanda ----
  { area: /volcanoes|musanze/i, luxury: [{ lodge: "one-and-only-gorillas-nest" }, { lodge: "bisate-lodge" }] },
  { area: /akagera/i, luxury: { lodge: "magashi" } },
  { area: /nyungwe/i, luxury: { lodge: "one-and-only-nyungwe-house" } },
];
