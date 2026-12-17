import Link from "next/link";
import type { ReactNode } from "react";
import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import type { TripItem } from "@/components/home/Carousel";

export type FilterTrip = TripItem & { groups: string[] };

const SHOW = 6; // two rows of three on desktop; the button under the grid leads to every trip

// Trips on a country page: a centred heading, a grid of up to six trips, and a button to all of them.
export default function CountryJourneys({ heading, journeys, allHref, allLabel }: { heading: ReactNode; journeys: FilterTrip[]; allHref: string; allLabel: string }) {
  return (
    <div>
      <div className="mb-8">{heading}</div>
      <ul className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        {journeys.slice(0, SHOW).map((it) => <li key={it.card.slug} className="flex [&>a]:w-full"><ItineraryCardView c={it.card} /></li>)}
      </ul>
      <div className="mt-8 flex justify-center lg:mt-10">
        <Link href={allHref} className="btn-secondary">{allLabel}</Link>
      </div>
    </div>
  );
}
