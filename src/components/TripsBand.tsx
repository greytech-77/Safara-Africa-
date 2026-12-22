import Link from "next/link";
import Carousel from "@/components/home/Carousel";
import SectionHeading from "@/components/home/SectionHeading";
import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import type { ItineraryCard } from "@/content/itineraries";
import type { Tier } from "@/content/itinerary-core";

// The trips section used on every page, straight after the introduction: white cards on the warm white page. tone line adds a hairline above and below.
// nav: the page has a sticky section menu, so links to #journeys stop lower and card photos may be a little shorter on small laptops. Spacing is tight so heading and whole cards fit one screen.
// grid: centred heading, all cards at once, button under them (homepage); otherwise one row with arrows and an outlined button under the cards.
// center: centred heading in the carousel too (used on the travel style pages).
// comfort: the Mid-range and Luxury pages: each card leads with that level and opens the trip with it selected.
export default function TripsBand({ title = "Our trips", italic = "and prices", cards, tone = "line", grid = false, nav = false, center = false, href = "/tours", more = "See all trips and prices", comfort }: {
  title?: string; italic?: string; cards: ItineraryCard[]; tone?: "line" | "linen"; grid?: boolean; nav?: boolean; center?: boolean; href?: string; more?: string; comfort?: Tier;
}) {
  if (!cards.length) return null;
  const bg = { line: "border-y border-line bg-linen", linen: "bg-linen" }[tone];
  const heading = <SectionHeading id="trips-title" title={title} italic={italic} oneLine center={grid || center} />;
  const all = <Link href={href} className={grid ? "btn-primary" : "btn-secondary"}>{more}</Link>;
  return (
    <section id="journeys" aria-labelledby="trips-title" className={`${nav ? "scroll-mt-0 [--photo-min:160px] lg:scroll-mt-[6px]" : "scroll-mt-[-48px] lg:scroll-mt-[-38px]"} px-[6%] py-[48px] lg:py-[56px] ${bg}`}>
      <div className="mx-auto w-full max-w-[1240px]">
        {grid ? (
          <>
            <div className="mb-8">{heading}</div>
            <ul className="mx-auto grid max-w-[1040px] gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {cards.map((c) => <li key={c.slug} className="flex"><ItineraryCardView c={c} comfort={comfort} /></li>)}
            </ul>
            <div className="mt-10 flex justify-center">{all}</div>
          </>
        ) : (
          <Carousel label="trip" compact center={center} heading={heading} items={cards.map((card) => ({ card, comfort }))} footer={all} />
        )}
      </div>
    </section>
  );
}
