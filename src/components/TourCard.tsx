import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import { getItinerary, toItineraryCard } from "@/content/itineraries";
import type { Tour } from "@/content/tours";

// Tour card from a tour: the shared trip card (ItineraryCardView). Every live tour has an itinerary page;
// a tour that does not (held back in site.ts) shows nothing rather than a card that links nowhere.
export default function TourCard({ tour }: { tour: Tour; large?: boolean }) {
  const it = getItinerary(tour.slug);
  return it ? <ItineraryCardView c={toItineraryCard(it)} /> : null;
}
