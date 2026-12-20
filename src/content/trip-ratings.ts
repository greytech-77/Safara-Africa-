// Guest ratings for each trip, shown as a star row on the trip card and as AggregateRating on the trip page.
//
// REAL REVIEWS ONLY. Fill a trip in only from genuine guest reviews of that trip (Google, TripAdvisor,
// SafariBookings…), copied from the live profile, and say where they come from. A trip that is not listed here,
// or has reviewCount 0, shows no rating at all. Never add a default, estimated or placeholder rating.
//
// Example (key = the trip's slug, as in /tours/<slug>):
//   "northern-circuit-classic-7-days": { rating: 4.8, reviewCount: 12, source: "SafariBookings", url: "https://…" },
export type TripRating = {
  rating: number; // average score, 1–5
  reviewCount: number; // number of real reviews behind it
  source: string; // where the reviews are published
  url?: string; // link to them
};

export const TRIP_RATINGS: Record<string, TripRating> = {
  // no real reviews yet: every rating row stays hidden
};

// The rating for a trip, or null when there are no real reviews (or the entry is not valid)
export function ratingFor(slug: string): { rating: number; reviewCount: number } | null {
  const r = TRIP_RATINGS[slug];
  if (!r || !Number.isInteger(r.reviewCount) || r.reviewCount < 1 || !(r.rating >= 1 && r.rating <= 5)) return null;
  return { rating: r.rating, reviewCount: r.reviewCount };
}
