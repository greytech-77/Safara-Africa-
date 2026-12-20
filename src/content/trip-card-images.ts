// Photos for the trip cards (ItineraryCardView), chosen per trip. The trip page itself keeps its own photos.
// A trip not listed here shows the first photo of its trip page, as before (treks, beach trips, gorilla trips).
// position: where to centre the 4:3 crop when the photo is upright or the subject sits off-centre.
const p = (name: string) => `/images/trips/${name}.jpg`;

export const TRIP_CARD_IMAGES: Record<string, { src: string; position?: string }> = {
  // Tanzania safaris
  "northern-circuit-classic-7-days": { src: p("rhino-grazing") },
  "safari-and-zanzibar-11-days": { src: p("giraffe-and-safari-vehicle") },
  "tanzania-luxury": { src: p("lion-golden-light") },
  "great-migration-river-crossings-9-days": { src: p("wildebeest-herd") },
  "great-migration-calving-8-days": { src: p("topi-and-calf"), position: "50% 25%" },
  "great-migration-central-serengeti-8-days": { src: p("wildebeest-portrait"), position: "50% 45%" },
  "tarangire-manyara-ngorongoro-3-days": { src: p("giraffe-plains"), position: "50% 55%" },
  "serengeti-ngorongoro-4-days": { src: p("cheetah-portrait") },
  "tarangire-serengeti-ngorongoro-5-days": { src: p("thomsons-gazelles") },
  "tanzania-fly-in": { src: "/images/hero/balloon-over-serengeti.jpg", position: "70% 15%" },
  "zanzibar-nyerere-fly-in": { src: p("lioness-resting") },
  "tarangire-day-trip": { src: p("giraffes-by-water") },
  "ngorongoro-crater-day-trip": { src: p("rhino-and-calf") },
  "great-migration-and-zanzibar-12-days": { src: "/images/hero/zanzibar-beach.jpg" },
  "migration-safari-8-days": { src: p("cheetah-in-grass") },
  "honeymoon-bush-and-beach-10-days": { src: p("giraffe-sunset-tree") },
  // Kenya
  "kenya-mara-amboseli": { src: p("cheetah-at-dusk") },
  "kenya-samburu-mara-fly-in": { src: p("lioness-and-cub") },
};
