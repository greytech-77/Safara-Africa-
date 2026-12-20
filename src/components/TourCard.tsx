import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import { getItinerary, toItineraryCard } from "@/content/itineraries";
import { img } from "@/content/site";
import type { Tour } from "@/content/tours";

// Tour card on the home, destination, lodge and travel-style pages: same design as "Similar journeys" (ItineraryCardView).
export default function TourCard({ tour }: { tour: Tour; large?: boolean }) {
  const it = getItinerary(tour.slug);
  const c = it
    ? toItineraryCard(it)
    : { slug: tour.slug, title: tour.title, days: tour.days, category: "Safari" as const, country: "Tanzania", image: img(tour.image, 1200), from: tour.price || null, months: [], route: tour.route, style: tour.style, bestMonths: "", luxury: /luxury/i.test(tour.style) };
  return <ItineraryCardView c={c} />;
}
