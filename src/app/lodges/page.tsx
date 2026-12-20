import type { Metadata } from "next";
import TripsBand from "@/components/TripsBand";
import { tripsForTours } from "@/content/trip-cards";
import { byPrice, tours } from "@/content/tours";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Leaf, Users } from "lucide-react";
import LodgeFinder from "@/components/lodge/LodgeFinder";
import SectionHeading from "@/components/home/SectionHeading";
import { lodges, lodgeImg } from "@/content/lodges";
import { destinationsWithLodges } from "@/content/lodge-pages";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Camps and lodges", description: "Safari camps and lodges we suggest in Tanzania, Kenya, Uganda and Rwanda: what each one is like, and which trips stay there.", alternates: { canonical: "/lodges" } };

const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const COUNTRIES = ["Tanzania", "Kenya", "Uganda", "Rwanda"];

const how: [typeof Leaf, string, string][] = [
  [CalendarDays, "Right place, right month", "Wildlife moves with the rain. We pick camps by where the animals usually are when you travel."],
  [Users, "Matched to you", "A couple on honeymoon and a family of five need different camps. We ask about you first, then suggest two or three."],
  [Leaf, "Good for the land", "We favour places that employ local people and look after the land around them, and you can ask us what each one does."],
];

export default async function LodgesPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const country = (Array.isArray(sp.country) ? sp.country[0] : sp.country)?.toLowerCase();
  const countries = COUNTRIES.filter((c) => lodges.some((l) => l.country === c));
  const items = lodges.map((l) => ({
    slug: l.slug, name: l.name, area: l.area, country: l.country, featured: l.featured,
    image: lodgeImg(l.image, 1200), thumb: lodgeImg(l.image, 300), line: l.oneLine ?? l.summary,
  }));
  const places = destinationsWithLodges();

  return (
    <div className="bg-linen">
      {/* HERO: text, then one wide photo */}
      <section className="px-[6%] pb-14 pt-12">
        <div className={inner}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <div>
              <h1 className="hero-script text-ink">
                Camps &amp; lodges
              </h1>
            </div>
            <p className="max-w-[520px] text-[18px] leading-[1.8] text-body">Where you sleep shapes a safari more than anything else you choose. These are some of the places we suggest. We book many others, so tell us if you have one in mind.</p>
          </div>
          <div className="relative mt-8 h-[260px] overflow-hidden rounded-[2px]">
            <Image src={lodgeImg("/images/lodges/tarangire-treetops-sunset.jpg", 2400)} alt="The sun setting over the bush below Tarangire Treetops" fill priority sizes="(min-width:1300px) 1240px, 88vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* B.4 FIND YOUR PLACE */}
      <section aria-labelledby="find-title" className={`border-y border-line bg-linen ${pad}`}>
        <div className={inner}>
          <LodgeFinder lodges={items} countries={countries} initial={country} />
        </div>
      </section>

      {/* TRIPS that use these lodges */}
      <TripsBand title="Trips that stay" italic="in these camps" tone="linen" cards={tripsForTours(tours.filter((t) => t.stays.some((x) => lodges.some((l) => l.name === x.name))).sort(byPrice))} />

      {/* B.3 HOW WE CHOOSE */}
      <section aria-labelledby="how-title" className="px-[6%] pb-[48px] lg:pb-[64px]">
        <div className={inner}>
          <h2 id="how-title" className="sr-only">How we choose</h2>
          <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
            {how.map(([Icon, t, d]) => (
              <li key={t} className="border-t border-line pt-6">
                <Icon aria-hidden className="h-8 w-8 text-gold" strokeWidth={1.4} />
                <h3 className="mt-3 font-serif text-[28px] leading-tight text-ink">{t}</h3>
                <p className="mt-2 text-[16px] leading-[1.7] text-body">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* B.5 OR BROWSE BY DESTINATION */}
      {places.length > 0 && (
        <section aria-labelledby="browse-title" className={pad}>
          <div className={inner}>
            <SectionHeading id="browse-title" title="Or browse" italic="by destination" className="mb-10" />
            <ul className="flex flex-wrap gap-3">
              {places.map((d) => (
                <li key={d.slug}>
                  <Link href={`/destinations/${d.slug}#stay`} className="inline-flex min-h-[46px] items-center rounded-[2px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink">{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* B.6 CAN’T DECIDE? */}
      <section aria-labelledby="match-title" className="grid bg-olive text-linen lg:grid-cols-2">
        <div className="relative h-[320px] lg:h-[480px]">
          <Image src={lodgeImg("/images/accomodations/treetops.jpg", 1400)} alt="A campfire and chairs under a tree at dusk" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-[6%] py-14 lg:px-16">
          <SectionHeading id="match-title" title="Can’t decide?" italic="We’ll match you" light italicClassName="text-[#FDFCFA]" />
          <p className="mt-6 max-w-[480px] text-[17px] leading-[1.8] text-linen/90">Tell us when you are travelling, who is coming and what you would love to see. We suggest the camps that fit, and build them into your journey.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light">Ask our team</Link>
            {waLink() && <a href={waLink("Hello Safara Africa, I’d like help choosing camps and lodges for my safari.")!} target="_blank" rel="noopener noreferrer" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">WhatsApp us</a>}
          </div>
        </div>
      </section>
    </div>
  );
}
