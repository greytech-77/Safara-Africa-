import Image from "next/image";
import Link from "next/link";
import type { ItineraryCard } from "@/content/itineraries";

// The one itinerary card used everywhere: /tours, the home grid and carousels, destination, country, lodge and
// travel-style pages, and "Similar journeys" on a trip page. No data imports, so client components can use it.
// Same look as the lodge-page card (TripCardWide): sand border, photo beside the details, everything centred.
// It sizes itself by its own width (a container query), not the screen: photo left and details right once the card
// is at least 30rem wide (two in a row on laptops), photo on top when narrower (phones, tight carousels).
//   notes        small chips under the route (Similar journeys uses them for "what is different from this trip")
//   homeCountry  the country left unsaid in the label line; any other country is named
const usd = (n: number) => "$" + n.toLocaleString("en-US");

export default function ItineraryCardView({
  c,
  notes = [],
  homeCountry = "Tanzania",
  sizes = "(min-width:1280px) 310px, (min-width:1024px) 25vw, 92vw",
}: {
  c: ItineraryCard;
  notes?: string[];
  homeCountry?: string;
  sizes?: string;
}) {
  const route = c.route.filter((r, i, a) => a.indexOf(r) === i);
  const label = [c.style || c.category, c.country !== homeCountry ? c.country : ""].filter(Boolean).join(" · ");
  return (
    <Link
      href={`/tours/${c.slug}`}
      className="@container block h-full border border-sand bg-white text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso"
    >
      <span className="grid h-full @[30rem]:grid-cols-2">
        <span className="relative block aspect-[3/2] overflow-hidden bg-tint @[30rem]:aspect-auto @[30rem]:min-h-[300px]">
          <Image src={c.image} alt="" fill sizes={sizes} quality={85} className="object-cover" />
          {c.flyIn && <span className="absolute left-0 top-0 bg-white/95 px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-ink">Fly-in option</span>}
        </span>
        <span className="flex flex-col items-center justify-center px-6 py-7 text-center @[30rem]:py-8">
          {label && <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">{label}</span>}
          <span className="mt-3 line-clamp-3 font-serif text-[24px] font-medium leading-[1.12] @[36rem]:text-[26px]">{c.title}</span>
          {route.length > 0 && <span className="mt-3 line-clamp-3 text-[14px] leading-[1.6] text-stone">{route.join(" · ")}</span>}
          {notes.length > 0 && (
            <span className="mt-3 flex flex-wrap justify-center gap-1.5">
              {notes.map((n) => <span key={n} className="rounded-full bg-tint px-2.5 py-1 text-[12px] leading-none text-ink">{n}</span>)}
            </span>
          )}
          <span aria-hidden className="mt-5 block h-px w-10 bg-gold-light" />
          <span className="mt-4 text-[15px]">
            {c.from !== null ? <>From <strong className="font-semibold">{usd(c.from)}</strong> per person</> : "Price on request"}
          </span>
          <span className="mt-3 text-[12px] font-semibold uppercase tracking-[0.2em]">View</span>
        </span>
      </span>
    </Link>
  );
}
