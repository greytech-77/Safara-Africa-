import type { Metadata } from "next";
import TripsBand from "@/components/TripsBand";
import { popularTrips, tripsForStyle } from "@/content/trip-cards";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import type { StyleSlug } from "@/content/style-pages";
import { styleImage, travelStyles } from "@/content/styles";
import { usd } from "@/content/itineraries";

export const metadata: Metadata = {
  title: "Ways to travel",
  description: "Safari and beach, honeymoon, luxury and mid-range safaris, family trips, the Great Migration, wildlife, gorillas, climbs, islands and trips for groups of friends in East Africa.",
  alternates: { canonical: "/travel-styles" },
};

// What each style card shows, worked out from the trips on that style’s page:
//   length  the trip lengths ("7 days", or "8-12 days" when they differ)
//   from    the lowest price of those trips; null when none has a price ("Price on request")
function summary(slug: string) {
  const cards = tripsForStyle(slug as StyleSlug);
  const days = cards.map((c) => c.days);
  const min = Math.min(...days), max = Math.max(...days);
  const prices = cards.map((c) => c.from).filter((p): p is number => p !== null);
  return {
    length: days.length ? (min === max ? `${min} days` : `${min}-${max} days`) : null,
    from: prices.length ? Math.min(...prices) : null,
  };
}

export default function TravelStylesPage() {
  return (
    <>
      <PageHero image="1580145575237-75fec2a0320b" title="Ways to travel" intro="Every trip is private and built around you. Pick the style that sounds like your holiday, and we’ll shape the rest." />

      <section aria-label="Travel styles" className="bg-linen px-[6%] py-[48px] lg:py-[64px]">
        <ul className="mx-auto grid max-w-[1240px] gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {travelStyles.map((s) => {
            const { length, from } = summary(s.slug);
            return (
              <li key={s.slug}>
                <Link href={`/travel-styles/${s.slug}`} className="group flex h-full flex-col">
                  <span className="relative block aspect-[4/3] overflow-hidden bg-tint">
                    <Image src={styleImage(s)} alt="" fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  </span>
                  <span className="mt-4 block font-serif text-[26px] font-medium leading-tight text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{s.name}</span>
                  <span className="mt-1.5 block text-[16px] leading-[1.6] text-body">{s.short}</span>
                  <span className="mt-auto pt-4" />
                  <span className="flex items-baseline justify-between gap-3 border-t border-line pt-3 text-[14px] text-stone">
                    <span>{length ?? ""}</span>
                    <span>{from !== null ? <>From <strong className="text-[17px] font-semibold text-ink">{usd(from)}</strong> pp</> : <span className="font-medium text-ink">Price on request</span>}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <TripsBand title="Popular trips" italic="and prices" cards={popularTrips(8)} />
      <CtaBand title="Not sure which one is you?" text="Tell us who is travelling and when. We will suggest a plan, whatever you call it." />
    </>
  );
}
