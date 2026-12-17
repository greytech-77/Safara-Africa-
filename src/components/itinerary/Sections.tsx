// Static (server-rendered) sections of an itinerary page.
import Image from "next/image";
import Link from "next/link";
import { BedDouble, CalendarDays, Compass, Download, Sun } from "lucide-react";
import { Arrow, CrumbArrow } from "@/components/Arrow";
import type { Itinerary, Tier } from "@/content/itineraries";
import { fromPrice, pricedSizes, tiersOf, toItineraryCard, TIER_LABEL, TIER_NOTE, usd } from "@/content/itineraries";
import type { Post } from "@/content/journal";
import { REPLY } from "@/content/site";
import Inclusions from "./Inclusions";
import ItineraryCardView from "./ItineraryCardView";
import PhotoStrip from "./PhotoStrip";
import PriceOptions from "./PriceOptions";
import RouteJourney, { type RouteStop } from "./RouteJourney";
import TripHighlights from "./TripHighlights";

const h2 = "font-serif text-[30px] font-medium leading-tight text-ink md:text-[36px]";

// A card with the title, trip facts and price, beside photos from the stops. On phones the photos sit above the card.
export function ItineraryHero({ it }: { it: Itinerary }) {
  const title = it.titleAccent ? `${it.title} ${it.titleAccent}` : it.title;
  const accent = it.titleAccent?.replace(/^- */, "").replace(/^./, (c) => c.toUpperCase()); // shown as a second, smaller line, so no dash
  const from = fromPrice(it);
  const photos = it.heroImages.slice(0, 4).map((p) => ({ ...p, caption: p.alt === title ? undefined : p.alt }));
  const facts = [
    { Icon: CalendarDays, label: "Length", value: `${it.days} ${it.days === 1 ? "day" : "days"}${it.nights ? `, ${it.nights} ${it.nights === 1 ? "night" : "nights"}` : ""}` },
    { Icon: Sun, label: "Best time", value: it.bestMonths.replaceAll(" - ", "\u00a0-\u00a0") },
    it.nights
      ? { Icon: BedDouble, label: "Comfort", value: tiersOf(it).map((t) => TIER_LABEL[t]).join(" or ") }
      : { Icon: Compass, label: "Trip type", value: it.category },
  ];
  return (
    <header className="border-b border-line">
      <div className="mx-auto w-[90%] max-w-[1280px] pb-7 pt-3">
        <div className="mb-1 flex items-center justify-between gap-4 text-[13px] text-stone">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap gap-1.5">
              <li><Link href="/" className="hover:text-ink">Home</Link> <CrumbArrow /></li>
              <li><Link href="/tours" className="hover:text-ink">Itineraries</Link> <CrumbArrow /></li>
              <li><Link href={`/tours?category=${encodeURIComponent(it.category)}`} className="hover:text-ink">{it.category}</Link></li>
            </ol>
          </nav>
          <a href="#pdf" aria-label="Download PDF" className="flex min-h-[44px] shrink-0 items-center gap-1.5 text-[14px] text-ink underline decoration-gold-light underline-offset-4 transition-colors hover:decoration-ink">
            <Download aria-hidden strokeWidth={1.5} className="size-4 text-gold" />
            <span><span className="max-sm:hidden">Download </span>PDF</span>
          </a>
        </div>
        {/* the gap matches the one between the photo slices, so the card reads as the first panel of the strip */}
        <div className="grid gap-1.5 lg:min-h-[380px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col rounded-[2px] border border-line bg-white p-5 sm:p-7">
            <h1 className="m-0 text-balance font-serif text-[34px] font-medium leading-[1.08] text-ink md:text-[42px]">
              {accent ? it.title.replace(/:$/, "") : it.title}
              {it.titleAccent && <span className="mt-1.5 block text-[22px] leading-snug text-stone md:text-[24px]"><span className="sr-only">: </span>{accent}</span>}
            </h1>
            <dl className="mb-6 mt-5 divide-y divide-line border-y border-line">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between gap-5 py-3">
                  <dt className="flex shrink-0 items-center gap-2.5 text-[14px] text-stone"><Icon aria-hidden strokeWidth={1.5} className="size-[18px] text-gold" />{label}</dt>
                  <dd className="text-balance text-right text-[15px] font-medium leading-snug text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <p className="text-[14px] leading-tight text-stone">
                {from === null ? (
                  <>Price<span className="mt-1 block text-[24px] font-semibold leading-none text-ink">On request</span></>
                ) : (
                  <>From<span className="mt-1 block whitespace-nowrap"><span className="text-[32px] font-semibold leading-none text-ink">{usd(from)}</span> per person</span></>
                )}
              </p>
              <a href="#book" className="flex min-h-[50px] min-w-[150px] flex-1 items-center justify-center rounded-[2px] bg-espresso px-6 text-[15px] font-semibold text-white transition-colors hover:bg-espresso-dark sm:max-w-[230px]">Request this trip</a>
            </div>
          </div>
          <PhotoStrip photos={photos} className="h-[200px] max-lg:order-first sm:h-[300px] lg:h-full" />
        </div>
      </div>
    </header>
  );
}

export function Highlights({ it }: { it: Itinerary }) {
  return (
    <section id="overview" aria-labelledby="overview-title" className="scroll-mt-16">
      <h2 id="overview-title" className={`${h2} mb-3`}>About this journey</h2>
      <p className="text-[18px] leading-[1.65] text-body">{it.overview}</p>
      <TripHighlights items={it.highlights} />
      {it.route.length > 1 && <RouteJourney stops={routeStops(it)} />}
    </section>
  );
}

// "About 2 h to Tarangire, then about 1.5 h to Karatu" -> 3.5 (to the nearest half hour)
function hoursIn(text: string): number | undefined {
  const minutes = [...text.matchAll(/([\d.]+) (h|min)\b/g)].reduce((n, [, v, unit]) => n + Number(v) * (unit === "h" ? 60 : 1), 0);
  return minutes ? Math.round(minutes / 30) / 2 || 0.5 : undefined;
}

// The stops with how you reach each one: from the route itself when it says so, else from the day you arrive there.
function routeStops(it: Itinerary): RouteStop[] {
  const onFoot = it.category === "Kilimanjaro" || it.category === "Trekking";
  let from = 0;
  return it.route.map((r, i) => {
    const at = it.dayPlan.findIndex((d, n) => n >= from && d.location === r.place);
    if (at >= 0) from = at + 1;
    const how = r.transfer || it.dayPlan[at]?.transfer || "";
    const stop = { place: r.place, nights: r.nights };
    if (i === 0) return stop;
    if (onFoot) return { ...stop, by: "foot" };
    if (r.flight) return { ...stop, by: "air", hours: hoursIn(how) };
    // a text such as "1.5 h to the airstrip, then a flight" gives the drive, not the flight, so no time is shown
    if (/flight/i.test(how)) return { ...stop, by: "air" };
    return { ...stop, by: "road", hours: hoursIn(how) };
  });
}

const cell = (it: Itinerary, tier: Tier, size: number) => {
  const v = it.rates.find((x) => x.tier === tier)?.perPerson[size];
  return typeof v === "number" ? usd(v) : "On request";
};

function PriceTable({ it }: { it: Itinerary }) {
  const rows = it.rates;
  const sizes = pricedSizes(it);
  const green = rows.some((r) => typeof it.greenSeason?.[r.tier] === "number");
  // at most one group size: the price of each level says it all, no table needed
  if (sizes.length < 2 && !green)
    return (
      <>
        <PriceOptions size={sizes[0]} />
        <p className="mt-3.5 text-[14px] leading-normal text-stone">
          {sizes.length
            ? <>{rows[0].season} guide price in USD for {sizes[0]} {sizes[0] === 1 ? "guest" : "guests"}, park fees included. Your written quote confirms it for your dates and group.</>
            : <>The price depends on your dates, group size and camps. Send us your dates and you will get a written price per person, with park fees included, {REPLY}.</>}
        </p>
        {/* the booking form is beside this on wide screens, but far below on small ones */}
        <a href="#book" className="btn-primary mt-4 w-full font-semibold sm:w-auto lg:hidden">{sizes.length ? "Request this trip" : "Ask for a price"}</a>
      </>
    );
  return (
    <>
      <div className="overflow-x-auto border border-line" tabIndex={0} role="region" aria-label="Prices per person by group size">
        <table className="w-full min-w-[420px] border-collapse text-left text-[15px]">
          <thead>
            <tr className="bg-tint text-ink">
              <th scope="col" className="px-4 py-3 font-semibold">Level</th>
              {sizes.map((g) => <th key={g} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">{g} {g === 1 ? "guest" : "guests"}</th>)}
              {green && <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">Green season (Apr-May)</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.tier} className="border-t border-line bg-white">
                <th scope="row" className="px-4 py-3 align-top font-semibold text-ink">
                  {TIER_LABEL[r.tier]}
                  <br /><span className="text-[13px] font-normal text-stone">{TIER_NOTE[r.tier]}</span>
                </th>
                {sizes.map((g) => <td key={g} className="whitespace-nowrap px-4 py-3 align-top">{cell(it, r.tier, g)}</td>)}
                {green && <td className="whitespace-nowrap px-4 py-3 align-top">{typeof it.greenSeason?.[r.tier] === "number" ? usd(it.greenSeason[r.tier]!) : "On request"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2.5 text-[14px] leading-normal text-stone">{rows[0].season} guide prices in USD, per person sharing, park fees included. Your written quote confirms them for your dates.</p>
    </>
  );
}

// One section for money questions: the price, then what it covers.
export function PriceAndInclusions({ it }: { it: Itinerary }) {
  return (
    <section id="prices" aria-labelledby="prices-title" className="scroll-mt-16">
      <h2 id="prices-title" className={`${h2} mb-4`}>Price and what’s included</h2>
      <div className="overflow-hidden rounded-[2px] border border-line bg-white">
        <div className="p-5 sm:p-7"><PriceTable it={it} /></div>
        <Inclusions included={it.included} excluded={it.excluded} />
      </div>
    </section>
  );
}

// Real reviews only. Hidden until there are some.
export function Reviews({ it }: { it: Itinerary }) {
  if (!it.reviews?.length) return null;
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-16">
      <h2 id="reviews-title" className={`${h2} mb-4`}>What travellers say</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {it.reviews.map((r) => (
            <li key={r.name + r.month} className="border border-[#E7E4DF] p-[22px] text-[14px] leading-[1.7] text-[#5E554A]">
              <p aria-label={`${r.rating} out of 5`} className="text-gold-dark">{"★".repeat(r.rating)}</p>
              <p className="mt-2">“{r.text}”</p>
              <p className="mt-3 text-[13px] font-semibold text-ink">{r.name}, {r.country} · {r.month} · {r.source}</p>
            </li>
          ))}
        </ul>
    </section>
  );
}

// Guides from the journal: the most relevant one large with its summary, the others smaller beside it.
export function JournalLinks({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  const [lead, ...rest] = posts;
  const meta = (p: Post) => <span className="block text-[13px] text-gold-dark">{p.category} · {p.readingTime} min read</span>;
  const photo = (p: Post, sizes: string, className: string) => (
    <span className={`relative block shrink-0 overflow-hidden bg-tint ${className}`}>
      <Image src={p.heroImage.src} alt="" fill sizes={sizes} quality={85} className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
    </span>
  );
  const card = "group flex overflow-hidden rounded-[2px] border border-line bg-white text-ink transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-[0_14px_30px_-20px_rgba(43,38,32,0.4)]";
  return (
    <section aria-labelledby="guides-title">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
        <div>
          <h2 id="guides-title" className={h2}>Plan with our guides</h2>
          <p className="mt-1 text-[15px] text-stone">Short reads from our team to help you prepare for this trip.</p>
        </div>
        <Link href="/journal" className="flex min-h-[44px] items-center gap-1.5 text-[14px] text-gold-dark underline-offset-4 hover:underline">All travel guides <Arrow /></Link>
      </div>
      <ul className="grid gap-3 sm:gap-4">
        <li>
          <Link href={`/journal/${lead.slug}`} className={`${card} flex-col sm:flex-row`}>
            {photo(lead, "(min-width:640px) 380px, 100vw", "h-[190px] sm:h-auto sm:min-h-[230px] sm:w-[44%]")}
            <span className="flex flex-1 flex-col p-5 sm:p-7">
              {meta(lead)}
              <span className="mt-2 font-serif text-[25px] font-medium leading-[1.15] transition-colors group-hover:text-gold-dark md:text-[27px]">{lead.fullTitle}</span>
              <span className="mt-2.5 text-[15px] leading-[1.6] text-body">{lead.excerpt}</span>
              <span className="mt-auto flex items-center gap-1.5 pt-4 text-[14px] font-medium text-ink">
                Read the guide <Arrow className="text-gold transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </span>
          </Link>
        </li>
        {rest.length > 0 && (
          <li>
            <ul className={`grid gap-3 sm:gap-4 ${rest.length > 1 ? "sm:max-lg:grid-cols-2 xl:grid-cols-2" : ""}`}>
              {rest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/journal/${p.slug}`} className={`${card} h-full`}>
                    {photo(p, "120px", "w-[104px] sm:w-[120px]")}
                    <span className="flex min-h-[110px] flex-1 flex-col justify-center gap-1.5 p-4">
                      {meta(p)}
                      <span className="font-serif text-[19px] font-medium leading-[1.2] transition-colors group-hover:text-gold-dark">{p.fullTitle}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        )}
      </ul>
    </section>
  );
}

// How another trip differs from this one, in two short notes: its length, and the places it adds (or leaves out).
const GATEWAYS = /^(arusha|moshi|karatu|nairobi|kigali|entebbe|dar es salaam)$/i // towns for a night on the way, not places people choose a trip for;
const areaKey = (p: string) => p.toLowerCase().replace(/^(central|northern|southern|western|eastern) /, "");
function differences(base: Itinerary, other: Itinerary): string[] {
  const d = other.days - base.days;
  const notes = [d === 0 ? "Same length" : `${Math.abs(d)} ${Math.abs(d) === 1 ? "day" : "days"} ${d > 0 ? "longer" : "shorter"}`];
  const places = (x: Itinerary) => [...new Set(x.route.map((r) => r.place).filter((p) => !GATEWAYS.test(p)))];
  const has = (x: Itinerary, p: string) => places(x).some((q) => areaKey(q) === areaKey(p));
  const adds = places(other).filter((p) => !has(base, p));
  const skips = places(base).filter((p) => !has(other, p));
  const list = (a: string[]) => (a.length > 2 ? `${a.slice(0, 2).join(", ")} and more` : a.join(" and "));
  if (adds.length) notes.push(`Adds ${list(adds)}`);
  else if (skips.length) notes.push(`Without ${list(skips)}`);
  return notes;
}

// Other trips to compare, each saying how it differs from this one. Swipe through them on phones.
export function SimilarItineraries({ base, trips }: { base: Itinerary; trips: Itinerary[] }) {
  if (!trips.length) return null;
  return (
    <section aria-labelledby="similar-title" className="border-y border-line bg-linen py-12 md:py-14">
      <div className="mx-auto w-[90%] max-w-[1280px]">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <div>
            <h2 id="similar-title" className={h2}>Similar journeys</h2>
            <p className="mt-1 text-[15px] text-stone">Not quite right? Compare these with the trip above.</p>
          </div>
          <Link href="/tours" className="flex min-h-[44px] items-center gap-1.5 text-[14px] text-gold-dark underline-offset-4 hover:underline">All journeys <Arrow /></Link>
        </div>
      </div>
      {/* a swipeable strip on phones and tablets, two in a row from laptop width up */}
      <ul className="no-scrollbar mx-auto flex w-full max-w-[1280px] snap-x snap-mandatory gap-4 overflow-x-auto px-[5%] pb-2 lg:grid lg:w-[90%] lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 max-lg:scroll-px-[5%]">
        {trips.map((t) => (
          <li key={t.slug} className="w-[min(560px,86%)] shrink-0 snap-start lg:w-auto">
            <ItineraryCardView c={toItineraryCard(t)} notes={differences(base, t)} homeCountry={base.country} />
          </li>
        ))}
      </ul>
    </section>
  );
}
