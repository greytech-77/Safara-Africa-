import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DestinationHero from "@/components/destination/DestinationHero";
import MonthPicker from "@/components/destination/MonthPicker";
import LodgeFeature from "@/components/destination/LodgeFeature";
import SectionNav, { type SectionLink } from "@/components/detail/SectionNav";
import { FaqList } from "@/components/detail/Cards";
import SectionHeading from "@/components/home/SectionHeading";
import Carousel, { type CarouselItem } from "@/components/home/Carousel";
import CountryPage from "@/components/country/CountryPage";
import { destinations, getDestination, matchFor, MONTHS, type Place } from "@/content/destinations";
import { toursFor, usd } from "@/content/tours";
import { lodges, lodgeImg } from "@/content/lodges";
import { posts } from "@/content/journal";
import { img, site } from "@/content/site";
import { highlightsFor, monthGuideFor } from "@/content/place-structure";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() { return destinations.map((d) => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const d = getDestination((await params).slug);
  return d ? { title: d.kind === "country" ? `${d.name} safaris and tours` : d.name, description: d.teaser } : {};
}

const pad = "px-[6%] py-[72px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const body = "text-[17px] font-light leading-[1.8] text-body";

// "Wildebeest, Zebra, Hippo, Giraffe" -> "wildebeest, zebra, hippo and giraffe"
const naturalList = (s: string) => {
  const parts = s.split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
  return parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}` : parts[0] ?? "";
};

// Tiles for "More places" and the country "Destinations in …" section
function PlaceTiles({ places }: { places: Place[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {places.map((p) => (
        <li key={p.slug}>
          <Link href={`/destinations/${p.slug}`} className="group relative block h-[300px] overflow-hidden">
            <Image src={img(p.image, 900)} alt={p.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 font-serif text-[27px] font-medium leading-tight text-white">{p.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const d = getDestination((await params).slug);
  if (!d) notFound();
  // country pages (Tanzania, Kenya, Uganda, Rwanda) have their own template
  if (d.kind === "country") return <CountryPage d={d} />;
  const key = matchFor(d);
  const theName = d.nameWithArticle ?? d.name;

  // ---------- data for each section ----------
  const journeys: CarouselItem[] = toursFor(key)
    .filter((t) => t.price > 0)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.price - b.price)
    .map((t) => ({
      href: `/tours/${t.slug}`, image: img(t.image, 900), alt: t.title, label: t.type, title: t.title,
      meta: `${t.days} ${t.days === 1 ? "day" : "days"} · from ${usd(t.price)} per person`, cta: "Discover",
    }));

  const stays = lodges
    .filter((l) => (l.park ?? "").includes(d.name.replace(" Crater", "")) || l.area.includes(key))
    .map((l) => ({ slug: l.slug, name: l.name, area: l.area, type: l.type, text: l.shortDescription ?? l.summary, bestFor: l.bestFor, image: lodgeImg(l.image, 1200) }));

  const k = key.toLowerCase();
  const articles = posts.filter((p) => (p.destination ?? "").toLowerCase().includes(k) || p.tags.includes(k)).slice(0, 3);

  // "What makes it special": photo highlights (hand-written, or built from special / things to do / routes)
  const { heading: specialHeading, items: highlights } = highlightsFor(d);
  const hasSpecial = highlights.length > 0;
  const routesAsHighlights = !d.special?.length && !d.experiences?.length && !d.doThings?.length && !!d.options?.length;

  // "When to go": the month picker for every place (hand-written for the Serengeti, built from the seasons elsewhere)
  const guide = monthGuideFor(d, highlights);
  const ratings = d.months?.length === 12 ? d.months : undefined;
  const hasWhen = !!(guide || d.dry || d.green || d.when?.length || ratings);

  const more = destinations.filter((p) => p.country === d.country && p.slug !== d.slug && p.kind !== "country").slice(0, 4);

  const facts: [string, string][] = [...(d.facts ?? []).map(([a, b]) => [a, b] as [string, string]), ...(d.suits ? [["Best for", d.suits] as [string, string]] : [])];
  const hasGoodToKnow = !!((!routesAsHighlights && d.options?.length) || d.pack?.length || d.faqs?.length);


  const tabs: SectionLink[] = [
    { id: "overview", label: "Overview" },
    ...(hasWhen ? [{ id: "when", label: "When to go" }] : []),
    ...(d.wildlife?.length ? [{ id: "wildlife", label: "Wildlife" }] : []),
    ...(stays.length ? [{ id: "stay", label: "Where to stay" }] : []),
    ...(journeys.length ? [{ id: "journeys", label: "Journeys" }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: d.name,
    description: d.teaser,
    image: img(d.image, 1600),
    url: `https://www.safaraafrica.com/destinations/${d.slug}`,
    containedInPlace: { "@type": "Country", name: d.country },
    ...(d.wildlife?.length ? { touristType: "Wildlife safari" } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 2.1 HERO */}
      <DestinationHero image={d.heroImage ?? img(d.image, 2400)} alt={`${d.name}: ${d.teaser}`} name={d.name} intro={d.tagline ?? (d.teaser.length < 120 ? d.teaser : undefined)} />

      {/* 2.2 IN-PAGE MENU */}
      {tabs.length > 1 && <SectionNav label={`${d.name} sections`} links={tabs} />}

      {/* 2.3 OVERVIEW */}
      <section id="overview" aria-labelledby="overview-title" className={`scroll-mt-[160px] bg-linen ${pad}`}>
        <div className={`${inner} grid gap-12 ${facts.length ? "lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-20" : ""}`}>
          <div className={facts.length ? "" : "max-w-[820px]"}>
            <SectionHeading id="overview-title" title={d.overviewHeading ?? "About"} italic={d.overviewHeadingItalic ?? d.name} />
            <div className="mt-8 space-y-5">{d.intro.map((p, i) => <p key={i} className={body}>{p}</p>)}</div>
          </div>
          {facts.length > 0 && (
            <aside aria-label="Quick facts" className="h-fit bg-sand p-10">
              <p className="text-[13px] uppercase tracking-[0.14em] text-gold-dark">Quick facts</p>
              <dl className="mt-4">
                {facts.map(([a, b]) => (
                  <div key={a} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 last:border-b-0">
                    <dt className="shrink-0 text-[15px] text-stone">{a}</dt>
                    <dd className="text-right text-[15px] text-ebony">{b}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </section>

      {/* 2.4 WHAT MAKES IT SPECIAL */}
      {hasSpecial && (
        <section aria-labelledby="special-title" className={`bg-linen ${pad} pt-0 lg:pt-0`}>
          <div className={inner}>
            <SectionHeading id="special-title" title={specialHeading[0]} italic={specialHeading[1]} className="mb-10 lg:mb-14" />
            {highlights.length >= 4 ? (
              // staggered: left 420 then 300, right starts 90px lower with 300 then 420.
              // On phones the two columns dissolve into one list, back in the original order.
              <div className="flex flex-col gap-10 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-0">
                {[highlights.filter((_, i) => i % 2 === 0), highlights.filter((_, i) => i % 2 === 1)].map((col, c) => (
                  <ul key={c} className={`contents md:block md:space-y-10 ${c === 1 ? "md:pt-[90px]" : ""}`}>
                    {col.map((h, r) => (
                      <li key={h.title} style={{ order: r * 2 + c }}>
                        <div className={`relative h-[300px] overflow-hidden ${(r % 2 === 0) === (c === 0) ? "md:h-[420px]" : "md:h-[300px]"}`}>
                          <Image src={h.image} alt={h.imageAlt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
                        </div>
                        <h3 className="mt-5 font-serif text-[28px] font-medium leading-tight text-ink">{h.title}</h3>
                        {h.line && <p className="mt-1.5 max-w-[520px] text-[16px] font-light leading-[1.7] text-stone">{h.line}</p>}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            ) : (
              <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
                {highlights.map((h) => (
                  <li key={h.title}>
                    <div className="relative h-[300px] overflow-hidden md:h-[360px]"><Image src={h.image} alt={h.imageAlt} fill sizes="(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw" className="object-cover" /></div>
                    <h3 className="mt-5 font-serif text-[28px] font-medium leading-tight text-ink">{h.title}</h3>
                    {h.line && <p className="mt-1.5 text-[16px] font-light leading-[1.7] text-stone">{h.line}</p>}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* 2.5 WHEN TO GO (olive band) */}
      {hasWhen && (
        <section id="when" aria-labelledby="when-title" className={`scroll-mt-[160px] bg-olive ${pad}`}>
          <div className={inner}>
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-12">
              <SectionHeading id="when-title" title="When to" italic="go" light />
              {guide && <p className="max-w-[380px] text-[17px] font-light leading-[1.7] text-linen/90 md:text-right">{d.monthIntro ?? "Choose a month to see what to expect."}</p>}
            </div>
            {guide ? (
              <>
                <MonthPicker months={guide} />
                {/* the existing "when to go" text, kept under the picker (the Serengeti's month guide already covers it) */}
                {!d.monthGuide && !!d.when?.length && (
                  <div className="mt-12 space-y-4 border-t border-linen/30 pt-8">
                    {d.when.map((w) => <p key={w} className="max-w-[820px] text-[17px] font-light leading-[1.8] text-linen/90">{w}</p>)}
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-10">
                {d.when?.map((w) => <p key={w} className="max-w-[820px] text-[17px] font-light leading-[1.8] text-linen/90">{w}</p>)}
                {(d.dry || d.green) && (
                  <dl className="grid gap-8 border-t border-linen/30 pt-8 md:grid-cols-3">
                    {d.dry && <div><dt className="text-[13px] uppercase tracking-[0.14em] text-[#E4D3B4]">Dry season</dt><dd className="mt-2 font-serif text-[26px] leading-snug text-linen">{d.dry}</dd></div>}
                    {d.green && <div><dt className="text-[13px] uppercase tracking-[0.14em] text-[#E4D3B4]">Green season</dt><dd className="mt-2 font-serif text-[26px] leading-snug text-linen">{d.green}</dd></div>}
                    {(d.dryBest || d.greenBest) && (
                      <div><dt className="text-[13px] uppercase tracking-[0.14em] text-[#E4D3B4]">Best for</dt><dd className="mt-2 text-[17px] font-light leading-[1.7] text-linen">{[d.dryBest, d.greenBest].filter(Boolean).join(". ")}</dd></div>
                    )}
                  </dl>
                )}
                {ratings && (
                  <div>
                    <ul aria-label="Month by month" className="grid grid-cols-6 border-l border-t border-linen/40 sm:grid-cols-12">
                      {ratings.map((r, i) => (
                        <li key={i} className={`border-b border-r border-linen/40 py-3 text-center text-[15px] ${r === "Best" ? "bg-linen text-ink" : r === "Good" ? "bg-linen/20 text-linen" : "text-linen/80"}`}>
                          {MONTHS[i]}<span className="sr-only">: {r}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 flex flex-wrap gap-6 text-[14px] text-linen/90">
                      <span className="flex items-center gap-2"><span aria-hidden className="size-3 bg-linen" />Best</span>
                      <span className="flex items-center gap-2"><span aria-hidden className="size-3 bg-linen/20 outline outline-1 outline-linen/40" />Good</span>
                      <span className="flex items-center gap-2"><span aria-hidden className="size-3 outline outline-1 outline-linen/40" />Mixed</span>
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2.6 WILDLIFE */}
      {d.wildlife && d.wildlife.length > 0 && (
        <section id="wildlife" aria-labelledby="wildlife-title" className={`scroll-mt-[160px] bg-linen ${pad} text-center`}>
          <div className={inner}>
            <SectionHeading id="wildlife-title" title="Wildlife" italic="you may see" center />
            <p className="mx-auto mt-10 max-w-[1000px] font-serif text-[clamp(30px,3.4vw,46px)] leading-[1.3] text-ink">{d.wildlife.join(" · ")}</p>
            {d.alsoSee && <p className="mt-6 text-[17px] font-light text-stone">Also look out for {naturalList(d.alsoSee)}.</p>}
          </div>
        </section>
      )}

      {/* 2.7 WHERE TO STAY */}
      {stays.length > 0 && (
        <section id="stay" aria-labelledby="stay-title" className={`scroll-mt-[160px] bg-sand ${pad}`}>
          <div className={inner}>
            <LodgeFeature heading={<SectionHeading id="stay-title" title="Where to" italic="stay" />} lodges={stays} />
            {d.lodgeNote && (
              <p className="mt-8 text-[16px] font-light text-body">
                {d.lodgeNote} <Link href={`/contact?destination=${d.slug}`} className="text-ink underline decoration-gold-light decoration-1 underline-offset-4 hover:decoration-ink">Ask us</Link>
              </p>
            )}
          </div>
        </section>
      )}

      {/* 2.8 JOURNEYS (fits one 1440×800 screen) */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className="scroll-mt-[160px] bg-linen px-[6%] py-[72px] lg:py-[44px]">
          <div className={inner}>
            <Carousel
              label="journey"
              compact
              heading={<SectionHeading id="journeys-title" title="Journeys" italic={`through ${theName}`} />}
              items={journeys}
              footer={<Link href="/tours" className="btn-secondary">All journeys</Link>}
            />
          </div>
        </section>
      )}

      {/* 2.9 PLAN YOUR VISIT */}
      {articles.length > 0 && (
        <section aria-labelledby="plan-title" className="bg-linen px-[6%] pb-[72px] lg:pb-[110px]">
          <div className={`${inner} grid gap-10 border-t border-line pt-[72px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-[110px]`}>
            <SectionHeading id="plan-title" title="Plan" italic="your visit" />
            <ul className="border-t border-line">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/journal/${a.slug}`} className="group flex items-center justify-between gap-6 border-b border-line py-6">
                    <span className="font-serif text-[24px] leading-snug text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-[26px]">{a.fullTitle}</span>
                    <ArrowRight aria-hidden size={22} strokeWidth={1.25} className="shrink-0 text-gold transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* GOOD TO KNOW: existing routes, packing list and FAQs (not in the design, kept so no content is lost) */}
      {hasGoodToKnow && (
        <section aria-labelledby="know-title" className={`bg-linen ${pad} ${articles.length ? "pt-0 lg:pt-0" : ""}`}>
          <div className={`${inner} space-y-16`}>
            <SectionHeading id="know-title" title="Good to" italic="know" />
            {!routesAsHighlights && d.options && d.options.length > 0 && (
              <div>
                <h3 className="font-serif text-[28px] font-medium text-ink">Routes and trek options</h3>
                <ul className="mt-4 border-t border-line">
                  {d.options.map(([len, name, desc]) => (
                    <li key={name} className="grid gap-1 border-b border-line py-5 md:grid-cols-[220px_1fr] md:gap-8">
                      <p className="font-serif text-[22px] text-ink">{name} <span className="text-[15px] text-stone">· {len}</span></p>
                      <p className="text-[16px] font-light leading-[1.7] text-body">{desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {d.pack && d.pack.length > 0 && (
              <div>
                <h3 className="font-serif text-[28px] font-medium text-ink">What to pack</h3>
                <ul className="mt-4 grid gap-x-12 border-t border-line md:grid-cols-2">
                  {d.pack.map((p) => <li key={p} className="border-b border-line py-3.5 text-[16px] font-light text-body">{p}</li>)}
                </ul>
              </div>
            )}
            {d.faqs && d.faqs.length > 0 && (
              <div>
                <h3 className="font-serif text-[28px] font-medium text-ink">{d.name} questions</h3>
                <div className="mt-4"><FaqList faqs={d.faqs} /></div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2.10 MORE PLACES */}
      {more.length > 0 && (
        <section aria-labelledby="more-title" className={`bg-sand ${pad}`}>
          <div className={inner}>
            <SectionHeading id="more-title" title="More places" italic={`in ${d.country}`} className="mb-10 lg:mb-12" />
            <PlaceTiles places={more} />
          </div>
        </section>
      )}

      {/* 2.11 CLOSING CALL TO ACTION */}
      <section aria-labelledby="ready-title" className="relative isolate overflow-hidden px-[6%] py-[120px] text-center lg:py-[160px]">
        <Image src={img(d.image, 2400)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
        <SectionHeading id="ready-title" title="Ready for" italic={`${theName}?`} light center />
        <p className="mx-auto mt-5 max-w-[560px] text-[17px] font-light leading-[1.7] text-white/90">{d.ctaLine ?? "Tell us your dates and we will plan it with you."}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={`/contact?destination=${d.slug}`} className="btn-light">Plan your journey</Link>
          <a href={waLink(`Hello ${site.shortName}, I'd like help planning a trip to ${theName}.`)} target="_blank" rel="noopener noreferrer" className="btn border border-linen text-linen hover:bg-linen hover:text-ink">WhatsApp us</a>
        </div>
      </section>
    </>
  );
}
