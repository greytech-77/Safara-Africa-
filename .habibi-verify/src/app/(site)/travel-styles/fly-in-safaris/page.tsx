// Fly-in safaris: light, airy, open, in the homepage palette (linen, sand, ink, gold; espresso only on the main buttons). Softly rounded photos (8px) and 4px buttons.
import Image from "next/image";
import Link from "next/link";
import { Check, Luggage, MapPin, Plane, Shuffle, Timer } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import { getDestination } from "@/content/destinations";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleTours, styleWhatsApp, themeVars, toCard } from "@/content/style-pages";

export const metadata = styleMetadata("fly-in-safaris");

const SLUG = "fly-in-safaris" as const;
const SAND = "#F1EADF";
const theme = themeVars({ accent: "#2B2620", accentSoft: SAND, surface: "#FAF7F2", radius: "8px", buttonRadius: "4px", label: "#8A6532" });
const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const accent = "text-ink";
const gold = "text-gold-dark";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[4px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[4px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";
const A = (f: string) => `/images/accomodations/${f}`;

// An example route. Change the stops here; the page draws the route from this list.
const ROUTE = [
  { stop: "Arusha", days: "Day 1", title: "Start near Arusha", text: "Land at Kilimanjaro International Airport and rest a night near Arusha, then board a small plane for the parks.", image: A("kilimanjaro-airport JRO.jpg"), alt: "A plane on the runway at Kilimanjaro International Airport, with the mountain behind" },
  { stop: "Serengeti", days: "Days 2–4", title: "Down onto the plains", text: "Your guide meets you at the airstrip, and the first game drive starts on the way to camp.", image: A("wildluxsunset.jpg"), alt: "Tents scattered across golden plains at sunset" },
  { stop: "Ngorongoro", days: "Days 5–6", title: "The crater", text: "A short hop to the crater highlands for a full day on the crater floor.", image: A("NGOROZEBRAA.jpg"), alt: "Zebra and wildebeest grazing on the crater floor below the crater wall" },
  { stop: "Nyerere", days: "Days 7–9", title: "South to the rivers", text: "Fly south to Nyerere for boat safaris on the Rufiji River and walks in the bush.", image: img("1673283961733-244a7879ac2d", 1200), alt: "Hippos and a fish eagle on a river" },
  { stop: "Zanzibar", days: "Days 10–12", title: "Wheels down by the sea", text: "A short flight to Zanzibar, and the beach by lunchtime.", image: img("1575999502951-4ab25b5ca889", 1200), alt: "Turquoise water and a white-sand beach on Zanzibar" },
];

const road = ["Villages and countryside on the way", "Game viewing between the parks", "Usually the lower cost", "Long days on rough roads between distant parks"];
const air = ["An hour in the air instead of a day on the road", "Remote parks such as Ruaha and Nyerere", "Views of the plains from above", "Soft bags and a luggage limit"];

const goodToKnow = [
  { icon: Luggage, title: "Soft bags only", text: "Small planes carry soft bags, with a weight limit of [PLACEHOLDER: to confirm with the airline]." },
  { icon: Timer, title: "Short, scenic flights", text: "Most hops are short, with views of the plains below." },
  { icon: MapPin, title: "Met at every airstrip", text: "Your guide or your camp is waiting on the airstrip when you land." },
  { icon: Shuffle, title: "Flexible to combine", text: "Mix flights with drives, or add the coast at the end." },
];

export default function FlyInPage() {
  const journeys = styleTours(SLUG).map(toCard);
  const review = STYLE_REVIEWS[SLUG];
  const where = ["serengeti", "nyerere", "ruaha", "zanzibar"].map((s) => getDestination(s)!).filter(Boolean);

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={img("1577702066866-6c8897d06443", 2400)}
        alt="An island and sandbar in clear water, seen from the air"
        title="Fly-in"
        italic="safaris"
        line="Link the parks and the coast by light aircraft."
        primary={{ label: "Plan a fly-in safari", href: contactHref(SLUG) }}
        secondary={{ label: "See fly-in journeys", href: "#journeys" }}
      />

      {/* 2. A SAFARI HOP BY HOP (route) */}
      <section aria-labelledby="route-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="route-title" title="A safari" italic="hop by hop" center italicClassName={gold} className="mb-12" />
          <InteractiveShowcase
            label="Stops on the route"
            autoplay={3000}
            autoplayLabel="the route"
            autoplayClassName="mx-auto mt-8 flex w-fit items-center gap-2 rounded-[4px] px-3 py-2 text-[14px] text-stone transition-colors hover:text-ink"
            listClassName="relative -mx-[6vw] flex justify-between gap-2 overflow-x-auto px-[6vw] pb-2 before:absolute before:left-[calc(6vw+28px)] before:right-[calc(6vw+28px)] before:top-[28px] before:border-t-2 before:border-dashed before:border-line-strong sm:mx-0 sm:px-0 sm:before:left-[10%] sm:before:right-[10%] no-scrollbar"
            buttonClassName="group relative flex min-w-[72px] flex-col items-center gap-3 text-[15px] text-stone transition-colors aria-pressed:text-ink sm:flex-1"
            panelClassName="mt-12"
            items={ROUTE.map((r) => ({
              id: r.stop,
              label: `${r.stop}, ${r.days}`,
              button: (
                <>
                  <span className="grid size-14 place-items-center rounded-full border-2 border-line-strong bg-white text-ink transition-colors group-hover:bg-sand group-aria-pressed:bg-ink group-aria-pressed:text-white">
                    <Plane aria-hidden size={22} strokeWidth={1.6} />
                  </span>
                  <span className="font-medium">{r.stop}</span>
                </>
              ),
              panel: (
                <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-14">
                  <div className="relative h-[260px] overflow-hidden rounded-[8px] md:h-[380px]"><Image src={r.image} alt={r.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></div>
                  <div>
                    <p className={`text-[13px] uppercase tracking-[0.16em] ${gold}`}>{r.days}</p>
                    <h3 className="mt-2 font-serif text-[36px] font-medium leading-tight text-ink">{r.title}</h3>
                    <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{r.text}</p>
                  </div>
                </div>
              ),
            }))}
          />
          <p className="mt-10 text-center text-[15px] text-stone">Example only: we plan your hops around your camps, dates and budget.</p>
        </div>
      </section>

      {/* 3. FLY-IN JOURNEYS (sand, white soft-circle arrows), straight after the route */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={`bg-sand ${pad}`}>
          <div className={inner}>
            <JourneyCarousel arrows="soft-circle" heading={<SectionHeading id="journeys-title" title="Fly-in" italic="journeys" italicClassName={gold} />} items={journeys} footer={<Link href="/tours" className={btnLine}>All journeys</Link>} />
          </div>
        </section>
      )}

      {/* 4. DRIVE OR FLY? */}
      <section aria-labelledby="drive-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="drive-title" title="Drive" italic="or fly?" italicClassName={gold} className="mb-10" />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-[10px] bg-sand p-8 md:p-10">
              <p className="font-serif text-[32px] text-ink">By road</p>
              <ul className="mt-5 space-y-3">{road.map((p) => <li key={p} className="flex gap-3 text-[16px] font-light leading-[1.6] text-body"><Check aria-hidden size={18} className={`mt-1 shrink-0 ${accent}`} />{p}</li>)}</ul>
            </div>
            <div className="rounded-[10px] bg-[#5C3F26] p-8 text-white md:p-10">
              <p className="flex items-center gap-3 font-serif text-[32px]">By air <Plane aria-hidden size={24} strokeWidth={1.5} /></p>
              <ul className="mt-5 space-y-3">{air.map((p) => <li key={p} className="flex gap-3 text-[16px] font-light leading-[1.6]"><Check aria-hidden size={18} className="mt-1 shrink-0" />{p}</li>)}</ul>
            </div>
          </div>
          <p className="mt-8 text-[17px] font-light text-body">Many guests mix both: drive the northern parks, then fly to the south or the coast.</p>
        </div>
      </section>

      {/* 5. WHERE THE SMALL PLANES GO */}
      <section aria-labelledby="where-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <SectionHeading id="where-title" title="Where the" italic="small planes go" italicClassName={gold} className="mb-10" />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {where.map((d) => (
              <li key={d.slug}>
                <Link href={`/destinations/${d.slug}`} className="group block">
                  <span className="relative block h-[300px] overflow-hidden rounded-[8px]"><Image src={img(d.image, 900)} alt={d.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
                  <span className="mt-4 block font-serif text-[27px] text-ink group-hover:underline group-hover:underline-offset-4">{d.name}</span>
                  <span className="mt-1 block text-[15px] font-light leading-[1.6] text-stone">{d.teaser}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. GOOD TO KNOW BEFORE YOU FLY */}
      <section aria-labelledby="know-title" className={pad}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
          <SectionHeading id="know-title" title="Good to know" italic="before you fly" italicClassName={gold} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {goodToKnow.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sand"><Icon aria-hidden size={22} strokeWidth={1.5} className={accent} /></span>
                <span>
                  <span className="block font-serif text-[24px] text-ink">{title}</span>
                  <span className="mt-1 block text-[16px] font-light leading-[1.7] text-body">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {review && (
        <section aria-label="A traveller's review" className={`${pad} text-center`}>
          <blockquote className="mx-auto max-w-[820px] font-serif text-[30px] italic leading-[1.4] text-ink">“{review.quote}”</blockquote>
          <p className={`mt-6 text-[14px] ${gold}`}>{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 7. CLOSING (plain) */}
      <ClosingCTA
        heading={["Ready for", "take-off?"]}
        italicClassName={gold}
        line="Tell us where you would like to go. We plan the flights, the camps and the guides around your dates."
        textClassName="text-body"
        othersClassName="border-[#E6DCCD] text-ink"
        others={otherStyles(SLUG)}
        primary={{ label: "Plan a fly-in safari", href: contactHref(SLUG), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: btnLine }}
      />
    </div>
  );
}
