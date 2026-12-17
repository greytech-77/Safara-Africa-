import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import TripsBand from "@/components/TripsBand";
import SectionHeading from "@/components/home/SectionHeading";
import { tripsForTours } from "@/content/trip-cards";
import { byPrice, tours } from "@/content/tours";
import { lodges, lodgeImg } from "@/content/lodges";
import { countrySlug } from "@/content/lodge-pages";
import { waLink } from "@/lib/whatsapp";

const inner = "mx-auto w-full max-w-[1240px]";
const countries = () => [...new Set(lodges.map((l) => l.country))];
const find = (slug: string) => countries().find((c) => countrySlug(c) === slug);

export function generateStaticParams() { return countries().map((c) => ({ country: countrySlug(c) })); }
export async function generateMetadata({ params }: { params: Promise<{ country: string }> }): Promise<Metadata> {
  const c = find((await params).country);
  return c ? { title: `Camps and lodges in ${c}`, description: `Safari camps and lodges we suggest in ${c}: what each one is like, and which trips stay there.`, alternates: { canonical: `/lodges/country/${countrySlug(c)}` } } : {};
}

// Every lodge we suggest in one country, three to a row.
export default async function CountryLodgesPage({ params }: { params: Promise<{ country: string }> }) {
  const country = find((await params).country);
  if (!country) notFound();

  const list = lodges.filter((l) => l.country === country).sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.area.localeCompare(b.area));
  const hero = list[0];
  const areas = [...new Set(list.map((l) => l.area))].map((area) => ({ area, items: list.filter((l) => l.area === area) }));
  const trips = tripsForTours(tours.filter((t) => t.stays.some((s) => list.some((l) => l.name === s.name))).sort(byPrice));

  return (
    <div className="bg-linen">
      {/* HERO */}
      <section className="px-[6%] pb-14 pt-12">
        <div className={inner}>
          <Link href={`/lodges?country=${countrySlug(country)}`} className="text-[14px] text-stone underline-offset-4 hover:text-ink hover:underline">All camps &amp; lodges</Link>
          <div className="mt-4 grid gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
            <h1 className="hero-script text-ink">{country} lodges</h1>
            <p className="max-w-[520px] text-[18px] leading-[1.8] text-body">{list.length} {list.length === 1 ? "place" : "places"} we suggest in {country}, from {areas.slice(0, 3).map((a) => a.area).join(", ")}{areas.length > 3 ? " and more" : ""}. We book many others, so tell us if you have one in mind.</p>
          </div>
          {hero && (
            <div className="relative mt-8 h-[260px] overflow-hidden rounded-[2px]">
              <Image src={lodgeImg(hero.image, 2400)} alt={hero.imageAlt ?? hero.name} fill priority sizes="(min-width:1300px) 1240px, 88vw" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* LODGES BY AREA */}
      <section aria-label={`Lodges in ${country}`} className="border-y border-line px-[6%] py-[48px] lg:py-[64px]">
        <div className={inner}>
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((l) => (
              <li key={l.slug}>
                <Link href={`/lodges/${l.slug}`} className="group block">
                  <span className="relative block h-[240px] overflow-hidden rounded-[2px]">
                    <Image src={lodgeImg(l.image, 900)} alt="" fill sizes="(min-width:1024px) 400px, (min-width:640px) 45vw, 88vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  </span>
                  <span className="mt-4 block text-[13px] uppercase tracking-[0.14em] text-gold-dark">{l.area}</span>
                  <span className="mt-1 block font-serif text-[26px] leading-tight text-ink group-hover:underline group-hover:underline-offset-4">{l.name}</span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-body">{l.oneLine ?? l.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* TRIPS */}
      <TripsBand title="Trips that stay" italic={`in ${country}`} tone="linen" cards={trips} />

      {/* HELP */}
      <section aria-labelledby="match-title" className="bg-olive px-[6%] py-14 text-linen">
        <div className={inner}>
          <SectionHeading id="match-title" title="Can’t decide?" italic="We’ll match you" light italicClassName="text-[#FDFCFA]" />
          <p className="mt-6 max-w-[560px] text-[17px] leading-[1.8] text-linen/90">Tell us when you are travelling, who is coming and what you would love to see in {country}. We suggest the camps that fit, and build them into your journey.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn-light">Ask our team</Link>
            {waLink() && <a href={waLink(`Hello Safara Africa, I'd like help choosing camps and lodges in ${country}.`)!} target="_blank" rel="noopener noreferrer" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">WhatsApp us</a>}
          </div>
        </div>
      </section>
    </div>
  );
}
