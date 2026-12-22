// One experience page (game drives, hot-air balloon…), drawn from its entry in src/content/experiences.ts, in the same
// design as the travel-style pages (SimpleStylePage): the photo hero with the title, the introduction (two sentences),
// the facts that are known, up to three trips, and the closing call to action with one button to the enquiry form.
// Only live pages are built; a draft's address returns "not found".
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TripsBand from "@/components/TripsBand";
import SectionHeading from "@/components/home/SectionHeading";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { getExperiencePage, livePages, type ExperiencePage } from "@/content/experiences";
import { fromPrice, getItinerary, toItineraryCard, type Itinerary } from "@/content/itineraries";
import { themeVars } from "@/content/style-pages";

// the same theme and buttons as SimpleStylePage
const theme = themeVars({ accent: "#2B2620", accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const gold = "text-gold-dark";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";

export const dynamicParams = false;
export function generateStaticParams() { return livePages.map((p) => ({ slug: p.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getExperiencePage((await params).slug);
  return p ? { title: p.seoTitle, description: p.metaDescription, alternates: { canonical: `/experiences/${p.slug}` } } : {};
}

// "Included in the trip", "Optional extra", or both, from the tours it is linked to
function includedOrOptional(p: ExperiencePage) {
  const inc = p.tours.filter((t) => t.how === "included").length, opt = p.tours.length - inc;
  if (!opt) return "Included in the trip";
  if (!inc) return "Optional extra";
  return `Included on ${inc} ${inc === 1 ? "trip" : "trips"}, an optional extra on ${opt}`;
}

export default async function ExperienceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const p = getExperiencePage((await params).slug);
  if (!p || !livePages.includes(p)) notFound();

  const contact = `/contact?experience=${p.slug}`;
  // only the facts we know; the rest stay hidden
  const facts = ([
    ["Where", p.facts.where], ["Best time", p.facts.bestTime], ["How long", p.facts.howLong],
    ["Included or optional extra", includedOrOptional(p)], ["Price", p.facts.price],
  ] as [string, string | undefined][]).filter((f): f is [string, string] => !!f[1]);
  // up to three trips: included first, then those with a price, in the order listed
  const trips = p.tours
    .map((l, i) => ({ l, i, it: getItinerary(l.slug) }))
    .filter((x): x is { l: typeof x.l; i: number; it: Itinerary } => !!x.it)
    .sort((a, b) => Number(a.l.how !== "included") - Number(b.l.how !== "included") || Number(fromPrice(a.it) === null) - Number(fromPrice(b.it) === null) || a.i - b.i)
    .slice(0, 3)
    .map(({ it }) => toItineraryCard(it));

  return (
    <div data-style-page={`experience-${p.slug}`} style={theme} className="bg-linen">
      <StyleHero
        image={p.image!}
        alt={p.imageAlt}
        title={p.hero[0]}
        italic={p.hero[1]}
        line={p.line}
        position={p.imagePosition}
        primary={{ label: "Add this to my safari", href: contact }}
        secondary={{ label: "See the trips", href: "#journeys" }}
      />

      <StyleIntro script={p.script} line={p.intro[0]} text={p.intro[1]} />

      <section aria-labelledby="facts-title" className={pad}>
        <div className="mx-auto w-full max-w-[1240px]">
          <SectionHeading id="facts-title" title="Good to" italic="know" center italicClassName={gold} className="mb-10" />
          <dl className="flex flex-wrap justify-center gap-x-10 gap-y-8">
            {facts.map(([k, v]) => (
              <div key={k} className="w-full text-center md:w-[calc((100%-80px)/3)]">
                <dt className="font-serif text-[26px] leading-tight text-ink">{k}</dt>
                <dd className="mx-auto mt-2 max-w-[340px] text-[16px] leading-[1.7] text-body">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TripsBand center title="Trips with" italic="this experience" cards={trips} href={`/tours?experience=${p.slug}`} more="See every trip with it" />

      <ClosingCTA
        heading={["Add it to", "your safari"]}
        italicClassName={gold}
        line="Tell us your dates and which trip you like. We reply within one working day with a plan and a price."
        textClassName="text-body"
        primary={{ label: "Add this to my safari", href: contact, className: btnFill }}
        whatsapp={{ label: "", href: null, className: "" }}
      />
    </div>
  );
}
