import Image from "next/image";
import { tripsForTours } from "@/content/trip-cards";
import Link from "next/link";
import { Plane, BookUser, ShieldCheck, Banknote, Languages, HeartPulse, type LucideIcon } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import DestinationTiles from "@/components/home/DestinationTiles";
import { FaqList } from "@/components/detail/Cards";
import CountryJourneys, { type FilterTrip } from "./CountryJourneys";
import DestinationExperiences from "@/components/destination/DestinationExperiences";
import { itineraries } from "@/content/itineraries";
import { destinations, type Place } from "@/content/destinations";
import { countryPages, type EssentialIcon, type Reason } from "@/content/country-pages";
import { byPrice, tours, type Tour } from "@/content/tours";
import { img, site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";

const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const body = "text-[17px] leading-[1.8] text-body";
const ICONS: Record<EssentialIcon, LucideIcon> = { plane: Plane, passport: BookUser, shield: ShieldCheck, money: Banknote, language: Languages, health: HeartPulse };
const COUNT = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

// Filter groups for the journey pills
const groupsOf = (t: Tour) => [
  ...(t.type === "Safari" ? ["Safari"] : []),
  ...(t.type === "Safari & beach" ? ["Safari & beach"] : []),
  ...(t.slug.includes("kilimanjaro") ? ["Kilimanjaro"] : []),
  ...(t.type === "Beach" ? ["Beach"] : []),
  ...(t.days <= 4 ? ["Short trips"] : []),
];

// Country page template (Tanzania, Kenya, Uganda, Rwanda). Place pages use their own template.
export default function CountryPage({ d }: { d: Place }) {
  const c = countryPages[d.slug] ?? {};
  const name = d.name;
  const inCountry = destinations.filter((p) => p.country === d.country && p.kind !== "country");
  const others = destinations.filter((p) => p.kind === "country" && p.slug !== d.slug);

  // reasons: written list, else the existing "experiences" (text only)
  const reasons: Reason[] = c.reasons ?? d.experiences?.map(([title, line]) => ({ title, line })) ?? [];

  const journeys: FilterTrip[] = tours
    .filter((t) => t.country === d.country)
    .sort(byPrice)
    .flatMap((t) => tripsForTours([t]).map((card) => ({ card, groups: groupsOf(t) })));

  const [ctaA, ctaB] = c.ctaHeading ?? [`Your ${name},`, "planned with you"];
  const jsonLd = [
    { "@context": "https://schema.org", "@type": ["Country", "TouristDestination"], name, description: c.heroLine ?? d.teaser, image: c.heroImage ?? img(d.image, 1600), url: `https://www.safaraafrica.com/destinations/${d.slug}` },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Destinations", item: "https://www.safaraafrica.com/destinations" },
        { "@type": "ListItem", position: 2, name, item: `https://www.safaraafrica.com/destinations/${d.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 2.1 HERO: only the country name on the photo */}
      <section className="relative isolate hero-h flex flex-col overflow-hidden bg-ebony text-white">
        <Image src={c.heroImage ?? d.heroImage ?? img(d.image, 2400)} alt={c.heroAlt ?? name} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/40" />
        <div className="flex flex-1 flex-col items-center justify-center px-[6%] py-10 text-center">
          <h1 className="hero-script text-[clamp(72px,11vw,150px)] leading-[1.05]">{name}</h1>
        </div>
      </section>

      {/* 2.2 WHY {COUNTRY} (plus the existing introduction) */}
      <section aria-labelledby="why-title" className={`bg-linen ${pad} text-center`}>
        <div className="mx-auto max-w-[900px]">
          <p id="why-title" className="text-[13px] uppercase tracking-[0.14em] text-gold">Why {name}</p>
          {c.whyStatement && (
            <p className="mt-6 font-serif text-[clamp(28px,3vw,40px)] leading-[1.3] text-ink">
              {c.whyStatement[0]} <em>{c.whyStatement[1]}</em>
            </p>
          )}
          <div className={`mx-auto max-w-[760px] space-y-5 ${c.whyStatement ? "mt-10" : "mt-6"}`}>
            {d.intro.map((p, i) => <p key={i} className={body}>{p}</p>)}
          </div>
        </div>
      </section>

      {/* TRIPS, straight after the introduction */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className="scroll-mt-[-48px] [--photo-min:170px] border-y lg:scroll-mt-[-38px] border-line bg-linen px-[6%] py-[48px] lg:py-[56px]">
          <div className={inner}>
            <CountryJourneys
              heading={<SectionHeading id="journeys-title" title="Trips" italic={`in ${name}`} oneLine center />}
              journeys={journeys}
              allHref={`/tours?country=${encodeURIComponent(d.country)}`}
              allLabel={`All ${name} trips`}
            />
          </div>
        </section>
      )}

      {/* EXPERIENCES: those of the trips in this country, each opening its main page */}
      <DestinationExperiences name={name} trips={itineraries.filter((it) => it.country === d.country)} />

      {/* 2.3 EXPLORE: the places in this country, as tiles (same on every country page) */}
      {inCountry.length > 0 && (
        <section aria-labelledby="regions-title" className={`bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="regions-title" title={`Explore ${name}`} center className="mb-8 lg:mb-10" />
            <DestinationTiles places={inCountry} fill />
          </div>
        </section>
      )}

      {/* 2.4 REASONS TO COME */}
      {reasons.length > 0 && (
        <section aria-labelledby="reasons-title" className={`border-y border-line bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="reasons-title" title={`${COUNT[reasons.length] ?? reasons.length} reasons`} italic="to come" className="mb-8 lg:mb-10" />
            <ol className="border-t border-line">
              {reasons.map((r, i) => {
                const row = (
                  <>
                    <span aria-hidden className="w-12 shrink-0 font-serif text-[30px] italic text-gold md:w-16">{String(i + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-serif text-[26px] font-medium leading-tight text-ink transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none md:text-[34px]">{r.title}</span>
                      <span className="mt-1 block text-[16px] text-stone">{r.line}</span>
                    </span>
                    {r.image && (
                      <span className="relative hidden h-[110px] w-[180px] shrink-0 overflow-hidden md:block">
                        <Image src={r.image} alt={r.imageAlt ?? ""} fill sizes="180px" className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                      </span>
                    )}
                  </>
                );
                return (
                  <li key={r.title} className="border-b border-line">
                    {r.link ? <Link href={r.link} className="group flex items-center gap-4 py-6 md:gap-8">{row}</Link> : <div className="flex items-center gap-4 py-6 md:gap-8">{row}</div>}
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {/* 2.5 THROUGH THE YEAR (olive) */}
      {c.seasons && c.seasons.length > 0 && (
        <section aria-labelledby="year-title" className={`bg-olive ${pad}`}>
          <div className={inner}>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between lg:mb-10">
              <SectionHeading id="year-title" title={name} italic="through the year" light />
              {c.seasonsLink && <Link href={c.seasonsLink.href} className="text-[15px] text-linen underline decoration-1 underline-offset-4 hover:decoration-2">{c.seasonsLink.label}</Link>}
            </div>
            <ul className="grid gap-10 md:grid-cols-3 md:gap-10">
              {c.seasons.map((s) => (
                <li key={s.name} className="border-t border-linen/40 pt-6">
                  <p className="text-[13px] uppercase tracking-[0.14em] text-[#FDFCFA]">{s.months}</p>
                  <h3 className="mt-3 font-serif text-[32px] leading-tight text-linen">{s.name}</h3>
                  <p className="mt-3 text-[16px] leading-[1.7] text-linen/90">{s.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 2.7 GOOD TO KNOW (plus the existing FAQs) */}
      {!!(c.essentials?.length || d.faqs?.length) && (
        <section aria-labelledby="know-title" className={`border-y border-line bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="know-title" title="Good to know" italic="before you go" className="mb-8 lg:mb-10" />
            {c.essentials && c.essentials.length > 0 && (
              <>
                <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {c.essentials.map((e) => {
                    const Icon = ICONS[e.icon];
                    return (
                      <li key={e.title}>
                        <Icon aria-hidden size={34} strokeWidth={1} className="text-gold-dark" />
                        <h3 className="mt-4 font-serif text-[26px] font-medium leading-tight text-ink">{e.title}</h3>
                        <p className="mt-2 text-[16px] leading-[1.7] text-body">{e.text}</p>
                        {e.link && <Link href={e.link.href} className="mt-2 inline-block text-[15px] text-ink underline decoration-gold-light decoration-1 underline-offset-4 hover:decoration-ink">{e.link.label}</Link>}
                      </li>
                    );
                  })}
                </ul>
                {c.essentialsCheckedOn && <p className="mt-10 text-[14px] text-stone">Last checked: {c.essentialsCheckedOn}</p>}
              </>
            )}
            {d.faqs && d.faqs.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-4 font-serif text-[28px] font-medium text-ink">{name} questions</h3>
                <FaqList faqs={d.faqs} />
              </div>
            )}
            <Link href="/faqs" className="btn-secondary mt-10">All questions</Link>
          </div>
        </section>
      )}

      {/* 2.8 PEOPLE AND CULTURE */}
      {c.culture && (
        <section aria-labelledby="culture-title" className={`bg-linen ${pad}`}>
          <div className={`${inner} ${c.culture.image ? "grid items-center gap-12 lg:grid-cols-2 lg:gap-20" : "max-w-[860px]"}`}>
            {c.culture.image ? (
              <div className="relative h-[360px] overflow-hidden lg:h-[520px]"><Image src={c.culture.image} alt={c.culture.imageAlt ?? ""} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
            ) : null}
            <div>
              <SectionHeading id="culture-title" title="People" italic="and culture" />
              <div className="mt-8 space-y-5">{c.culture.paragraphs.map((p) => <p key={p} className={body}>{p}</p>)}</div>
            </div>
          </div>
        </section>
      )}

      {/* 2.9 CONTINUE ACROSS EAST AFRICA */}
      {others.length > 0 && (
        <section aria-labelledby="continue-title" className={`border-y border-line bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="continue-title" title="Continue" italic="across East Africa" className="mb-8 lg:mb-10" />
            <ul className="grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/destinations/${o.slug}`} className="group relative block h-[280px] isolate overflow-hidden rounded-2xl md:h-[380px]">
                    {/* the same photo as that country's own hero */}
                    <Image src={countryPages[o.slug]?.heroImage ?? o.heroImage ?? img(o.image, 1000)} alt={o.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <span className="block font-serif text-[34px] font-medium leading-tight">{o.name}</span>
                      {countryPages[o.slug]?.continueLine && <span className="mt-1 block text-[15px] text-white/90">{countryPages[o.slug]!.continueLine}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 2.10 CLOSING CALL TO ACTION */}
      <section aria-labelledby="ready-title" className="relative isolate overflow-hidden px-[6%] py-[72px] text-center lg:py-[96px]">
        <Image src={c.ctaImage ?? img(d.image, 2400)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
        <SectionHeading id="ready-title" title={ctaA} italic={ctaB} light center />
        <p className="mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.7] text-white/90">{c.ctaLine ?? "Tell us your dates and what you would love to see. We reply within one working day."}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href={`/contact?destination=${d.slug}`} className="btn-light">Plan your journey</Link>
          {waLink() && <a href={waLink(`Hello ${site.shortName}, I’d like help planning a trip to ${name}.`)!} target="_blank" rel="noopener noreferrer" className="btn border border-linen text-linen hover:bg-linen hover:text-ink">WhatsApp us</a>}
        </div>
      </section>
    </>
  );
}
