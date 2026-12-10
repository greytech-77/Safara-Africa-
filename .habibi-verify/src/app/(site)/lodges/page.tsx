import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LodgeFinder from "@/components/lodge/LodgeFinder";
import SectionHeading from "@/components/home/SectionHeading";
import { lodges, lodgeImg } from "@/content/lodges";
import { destinationsWithLodges } from "@/content/lodge-pages";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Camps and lodges", description: "The safari camps and lodges we work with in Tanzania, Kenya, Uganda and Rwanda." };

const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const COUNTRIES = ["Tanzania", "Kenya", "Uganda", "Rwanda"];

const how = [
  ["We have stayed there", "Every camp and lodge we suggest is one our team knows first-hand: the rooms, the food and the guiding."],
  ["Matched to you", "We choose for your trip, not from a list: the right setting, style and budget for the month you travel."],
  ["Good for the land", "We favour places that employ local people and look after the land and wildlife around them."],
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
      {/* B.1 the header is solid on this page (Header.tsx); B.2 HERO: text, then one wide photo */}
      <section className="px-[6%] pb-[70px] pt-[150px] lg:pb-[90px] lg:pt-[170px]">
        <div className={inner}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <div>
              <h1 className="font-serif text-[clamp(56px,6.6vw,96px)] font-medium leading-[0.98] text-ink">
                <span className="block">Camps</span>
                <span className="script-line block">&amp; lodges</span>
              </h1>
            </div>
            <p className="max-w-[520px] text-[18px] font-light leading-[1.8] text-body">Every place we suggest is one we know first-hand, chosen for its setting, its guiding and the way it looks after you. Here are the camps and lodges we work with across East Africa.</p>
          </div>
          <div className="relative mt-12 h-[300px] overflow-hidden rounded-[4px] md:h-[520px]">
            <Image src={lodgeImg("/images/lodges/placeholders/tortilis-camp.jpg", 2400)} alt="A safari camp in Amboseli with Mount Kilimanjaro behind" fill priority sizes="(min-width:1300px) 1240px, 88vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* B.3 HOW WE CHOOSE */}
      <section aria-labelledby="how-title" className="px-[6%] pb-[80px] lg:pb-[110px]">
        <div className={inner}>
          <h2 id="how-title" className="sr-only">How we choose</h2>
          <ol className="grid gap-10 md:grid-cols-3 md:gap-12">
            {how.map(([t, d], i) => (
              <li key={t} className="border-t border-line pt-6">
                <p className="font-serif text-[30px] italic leading-none text-gold">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-[28px] leading-tight text-ink">{t}</h3>
                <p className="mt-2 text-[16px] font-light leading-[1.7] text-body">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* B.4 FIND YOUR PLACE */}
      <section aria-labelledby="find-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <LodgeFinder lodges={items} countries={countries} initial={country} />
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
                  <Link href={`/destinations/${d.slug}#stay`} className="inline-flex min-h-[46px] items-center rounded-full border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink">{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* B.6 CAN'T DECIDE? */}
      <section aria-labelledby="match-title" className="grid bg-olive text-linen lg:grid-cols-2">
        <div className="relative h-[320px] lg:h-[480px]">
          <Image src={lodgeImg("/images/accomodations/treetops.jpg", 1400)} alt="A campfire and chairs under a tree at dusk" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-[6%] py-14 lg:px-16">
          <SectionHeading id="match-title" title="Can’t decide?" italic="We’ll match you" light italicClassName="text-[#F0E2C8]" />
          <p className="mt-6 max-w-[480px] text-[17px] font-light leading-[1.8] text-linen/90">Tell us when you are travelling, who is coming and what you would love to see. We suggest the camps that fit, and build them into your journey.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light">Ask our team</Link>
            <a href={waLink("Hello Safara Africa, I'd like help choosing camps and lodges for my safari.")} target="_blank" rel="noopener noreferrer" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">WhatsApp us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
