// Great Migration: the site colours, with a month-by-month tracker of where the herds usually are.
import TripsBand from "@/components/TripsBand";
import { tripsForStyle } from "@/content/trip-cards";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import MigrationTracker, { type MigrationMonth, type Zone } from "@/components/style/MigrationTracker";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { getDestination } from "@/content/destinations";
import { img } from "@/content/site";
import { contactHref, STYLE_REVIEWS, styleMetadata, styleWhatsApp, themeVars } from "@/content/style-pages";

export const metadata = styleMetadata("great-migration");

const SLUG = "great-migration" as const;
const ESPRESSO = "#5C3F26";
const theme = themeVars({ accent: ESPRESSO, accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: ESPRESSO });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const accent = "text-[#5C3F26]";

// The month a zone is linked to, and the journey for it (calving, central Serengeti or river crossings)
const ZONE_OF: Zone[] = ["south", "south", "south", "central", "central", "west", "north", "north", "north", "north", "east", "south"];
const TOUR_OF = (i: number) =>
  i <= 2 || i === 11 ? "great-migration-calving-8-days" : i >= 6 && i <= 9 ? "great-migration-river-crossings-9-days" : "great-migration-central-serengeti-8-days";

const tips = [
  ["Book early", "Camps near the river crossings and on the calving plains are small and popular. Booking well ahead gives you the best choice."],
  ["Stay longer", "The herds keep no timetable. Three or four nights in one area give you the best chance of seeing the action."],
  ["Be patient", "A crossing can take hours to begin, or not happen that day at all. Your guide knows where to wait."],
  ["Think calving", "January to March is quieter than the crossing season, with newborn calves on the plains and predators close by."],
];

export default function GreatMigrationPage() {
  const review = STYLE_REVIEWS[SLUG];
  const serengeti = getDestination("serengeti");

  const months: MigrationMonth[] = (serengeti?.monthGuide ?? []).map((g, i) => ({
    month: g.month, season: g.season, where: g.where, text: g.text, zone: ZONE_OF[i], href: `/tours/${TOUR_OF(i)}`,
  }));

  return (
    <div data-style-page={SLUG} style={theme} className="bg-[#FDFCFA]">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={"/images/hero/serengeti-wildebeest-herd.jpg"}
        alt="A large wildebeest herd resting and grazing on the green plains of the Serengeti"
        position="object-[30%_center]"
        title="Great Migration"
        italic="safaris"
        line="Be in the right place for the calving and the river crossings."
        primary={{ label: "Plan a migration safari", href: contactHref(SLUG) }}
        secondary={{ label: "See migration journeys", href: "#journeys" }}
      />

      {/* INTRODUCTION (shared StyleIntro) */}
      <StyleIntro
        script="The greatest show on earth"
        line="The herds move all year. We match your month to the right part of the Serengeti."
        text="January to March is calving on the southern plains. July to October is the time for river crossings in the north. Tell us when you can travel."
      />

      {/* TRIPS, straight after the introduction */}
      <TripsBand center title="Migration trips" italic="and prices" cards={tripsForStyle(SLUG)} tone="linen" />

      {/* 3. FOLLOW THE HERDS (dark band, the page's signature) */}
      {months.length === 12 && (
        <section aria-labelledby="follow-title" className="bg-[#2B2620] px-[6%] py-[40px] lg:py-[56px]">
          <div className={inner}>
            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="follow-title" title="Follow" italic="the herds" light italicClassName="text-[#FDFCFA]" />
              <p className="max-w-[380px] text-[17px] leading-[1.7] text-[#FDFCFA]/90 md:text-right">Choose a month to see where the herds usually are. Rains shift them from year to year.</p>
            </div>
            <MigrationTracker months={months} />
          </div>
        </section>
      )}

      {/* 4. TWO MOMENTS */}
      <section aria-label="Two moments" className="grid md:grid-cols-2">
        {[
          { title: "Calving season", when: "January - March", where: "Southern Serengeti", text: "Thousands of calves are born on the short-grass plains, with lion, cheetah and hyena close by.", image: img("1518459384564-ecfd8e80721f", 1600), alt: "Wildebeest herds grazing on open golden plains" },
          { title: "River crossings", when: "July - October", where: "Northern Serengeti", text: "The herds gather on the banks of the Mara River, then plunge across past waiting crocodiles.", image: img("1564101160531-4838e8a5f4e7", 1600), alt: "Wildebeest crossing a river" },
        ].map((p) => (
          <article key={p.title} className="relative isolate flex h-[560px] flex-col justify-end overflow-hidden p-[6%] text-white md:h-[720px] md:p-12">
            <Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <p className="text-[13px] uppercase tracking-[0.12em] text-[#FDFCFA]">{p.when} · {p.where}</p>
            <h2 className="mt-3 font-serif text-[44px] font-medium italic leading-none md:text-[56px]">{p.title}</h2>
            <p className="mt-4 max-w-[440px] text-[17px] leading-[1.7] text-white/90">{p.text}</p>
          </article>
        ))}
      </section>

      {/* 7. BEFORE YOU BOOK */}
      <section aria-labelledby="tips-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="tips-title" title="Before" italic="you book" italicClassName={accent} />
          <ol className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {tips.map(([t, d], i) => (
              <li key={t}>
                <p className={`font-serif text-[72px] font-medium leading-none ${accent}`}>{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 font-serif text-[28px] font-medium text-ebony">{t}</p>
                <p className="mt-2 text-[16px] leading-[1.75] text-body">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/journal/great-migration-month-by-month" className={`mt-8 inline-block text-[16px] underline decoration-1 underline-offset-4 hover:decoration-2 ${accent}`}>The Great Migration, month by month</Link>
        </div>
      </section>

      {/* review: hidden until a real one exists */}
      {review && (
        <section aria-label="A traveller's review" className={`border-y border-line bg-linen ${pad} text-center`}>
          <blockquote className="mx-auto max-w-[860px] font-serif text-[34px] font-medium italic leading-[1.3] text-ebony">“{review.quote}”</blockquote>
          <p className={`mt-6 text-[14px] uppercase tracking-[0.14em] ${accent}`}>{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 8. CLOSING (plain, no photo) */}
      <ClosingCTA
        heading={["Tell us your month.", "We’ll find the herds."]}
        line="Tell us when you can travel, and we will place you where the herds usually are."
        className="border-t border-line"
        textClassName="text-body"
        primary={{ label: "Plan my migration safari", href: contactHref(SLUG), className: "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark" }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: "inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink" }}
      />
    </div>
  );
}
