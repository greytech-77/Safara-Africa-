// Great Migration: dramatic, bold, moving. Warm sand page, burnt-sienna accent, a dark band with apricot highlights,
// heavier type for big numbers, square corners and filled square arrows.
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import MigrationTracker, { type MigrationMonth, type Zone } from "@/components/style/MigrationTracker";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import { getDestination } from "@/content/destinations";
import { getLodge } from "@/content/lodges";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleTours, styleWhatsApp, themeVars, toCard } from "@/content/style-pages";

export const metadata = styleMetadata("great-migration");

const SLUG = "great-migration" as const;
const SIENNA = "#7A3B22";
const theme = themeVars({ accent: SIENNA, accentSoft: "#E9DCC8", surface: "#F3E9DB", radius: "0px", buttonRadius: "0px", label: SIENNA });
const pad = "px-[6%] py-[80px] lg:py-[120px]";
const inner = "mx-auto w-full max-w-[1240px]";
const sienna = "text-[#7A3B22]";
const btnFill = "inline-flex min-h-[52px] items-center justify-center bg-[#7A3B22] px-8 text-[14px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#5F2D19]";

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
  const journeys = styleTours(SLUG).map(toCard);
  const review = STYLE_REVIEWS[SLUG];
  const serengeti = getDestination("serengeti");

  // TO CHECK by the guides: the month-by-month text (shared with the Serengeti page).
  const months: MigrationMonth[] = (serengeti?.monthGuide ?? []).map((g, i) => ({
    month: g.month, season: g.season, where: g.where, text: g.text, zone: ZONE_OF[i], href: `/tours/${TOUR_OF(i)}`,
  }));

  const fourSeasons = getLodge("four-seasons-safari-lodge-serengeti");
  const camps = [
    { months: "December – March", area: "Ndutu and the southern plains", names: ["[PLACEHOLDER: seasonal camp names]"] },
    { months: "April – June", area: "Central or western Serengeti", names: [...(fourSeasons ? [fourSeasons.name] : []), "[PLACEHOLDER: seasonal camp names]"] },
    { months: "July – November", area: "Mara River, northern Serengeti", names: ["[PLACEHOLDER: seasonal camp names]"] },
  ];

  return (
    <div data-style-page={SLUG} style={theme} className="bg-[#F3E9DB]">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={"/images/journal/ndutu-calving-season.jpg"}
        alt="Wildebeest herds running across the plains in a cloud of dust"
        title="Great Migration"
        italic="safaris"
        line="Be in the right place for the calving and the river crossings."
        primary={{ label: "Plan a migration safari", href: contactHref(SLUG) }}
        secondary={{ label: "See migration journeys", href: "#journeys" }}
      />

      {/* 2. INTRO */}
      <section aria-labelledby="intro-title" className={pad}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
          <SectionHeading id="intro-title" title="The greatest show" italic="on earth" className="!font-semibold" italicClassName={sienna} />
          <div className="space-y-5">
            <p className="font-serif text-[26px] leading-[1.4] text-ebony md:text-[30px]">The herds move all year. We match your month to the right part of the Serengeti, from the calving plains of Ndutu to the Mara River crossings.</p>
            {serengeti?.when?.[0] && <p className="text-[17px] font-light leading-[1.8] text-body">{serengeti.when[0]}</p>}
          </div>
        </div>
      </section>

      {/* 3. FOLLOW THE HERDS (dark band, the page's signature) */}
      {months.length === 12 && (
        <section aria-labelledby="follow-title" className="bg-[#2B2620] px-[6%] py-[80px] lg:py-[110px]">
          <div className={inner}>
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <SectionHeading id="follow-title" title="Follow" italic="the herds" light className="!font-semibold" italicClassName="text-[#E7B48A]" />
              <p className="max-w-[380px] text-[17px] font-light leading-[1.7] text-[#F3E9DB]/90 md:text-right">Choose a month to see where the herds usually are. Rains shift them from year to year.</p>
            </div>
            <MigrationTracker months={months} />
          </div>
        </section>
      )}

      {/* 4. TWO MOMENTS */}
      <section aria-label="Two moments" className="grid md:grid-cols-2">
        {[
          { title: "Calving season", when: "January – March", where: "Southern Serengeti", text: "Thousands of calves are born on the short-grass plains, with lion, cheetah and hyena close by.", image: img("1518459384564-ecfd8e80721f", 1600), alt: "Wildebeest herds grazing on open golden plains" },
          { title: "River crossings", when: "July – October", where: "Northern Serengeti", text: "The herds gather on the banks of the Mara River, then plunge across past waiting crocodiles.", image: img("1564101160531-4838e8a5f4e7", 1600), alt: "Wildebeest crossing a river" },
        ].map((p) => (
          <article key={p.title} className="relative isolate flex h-[560px] flex-col justify-end overflow-hidden p-[6%] text-white md:h-[720px] md:p-12">
            <Image src={p.image} alt={p.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="-z-20 object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <p className="text-[13px] uppercase tracking-[0.18em] text-[#F6D9C0]">{p.when} · {p.where}</p>
            <h2 className="mt-3 font-serif text-[44px] font-semibold italic leading-none md:text-[56px]">{p.title}</h2>
            <p className="mt-4 max-w-[440px] text-[17px] font-light leading-[1.7] text-white/90">{p.text}</p>
          </article>
        ))}
      </section>

      {/* 5. CAMPS THAT FOLLOW THE HERDS */}
      <section aria-labelledby="camps-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="camps-title" title="Camps that follow" italic="the herds" className="!font-semibold" italicClassName={sienna} />
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {camps.map((c) => (
              <li key={c.months} className="border-t-2 border-[#7A3B22] pt-6">
                <p className={`font-serif text-[30px] font-semibold leading-tight ${sienna}`}>{c.months}</p>
                <p className="mt-1 text-[13px] uppercase tracking-[0.14em] text-stone">{c.area}</p>
                <ul className="mt-5 space-y-2">{c.names.map((n) => <li key={n} className="font-serif text-[22px] text-ebony">{n}</li>)}</ul>
              </li>
            ))}
          </ul>
          {serengeti?.lodgeNote && <p className="mt-10 text-[16px] font-light text-body">{serengeti.lodgeNote}</p>}
        </div>
      </section>

      {/* 6. MIGRATION JOURNEYS (darker sand, filled square arrows) */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={`bg-[#E9DCC8] ${pad}`}>
          <div className={inner}>
            <JourneyCarousel arrows="filled-square" heading={<SectionHeading id="journeys-title" title="Migration" italic="journeys" className="!font-semibold" italicClassName={sienna} />} items={journeys} footer={<Link href="/tours" className={btnFill}>All journeys</Link>} />
          </div>
        </section>
      )}

      {/* 7. BEFORE YOU BOOK */}
      <section aria-labelledby="tips-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="tips-title" title="Before" italic="you book" className="!font-semibold" italicClassName={sienna} />
          <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {tips.map(([t, d], i) => (
              <li key={t}>
                <p className={`font-serif text-[72px] font-semibold leading-none ${sienna}`}>{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-3 font-serif text-[28px] font-semibold text-ebony">{t}</p>
                <p className="mt-2 text-[16px] font-light leading-[1.75] text-body">{d}</p>
              </li>
            ))}
          </ol>
          <Link href="/journal/great-migration-month-by-month" className={`mt-12 inline-block text-[16px] underline decoration-1 underline-offset-4 hover:decoration-2 ${sienna}`}>The Great Migration, month by month</Link>
        </div>
      </section>

      {/* review: hidden until a real one exists */}
      {review && (
        <section aria-label="A traveller's review" className={`bg-[#E9DCC8] ${pad} text-center`}>
          <blockquote className="mx-auto max-w-[860px] font-serif text-[34px] font-semibold italic leading-[1.3] text-ebony">“{review.quote}”</blockquote>
          <p className={`mt-6 text-[14px] uppercase tracking-[0.14em] ${sienna}`}>{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 8. CLOSING (photo) */}
      <ClosingCTA
        heading={["Tell us your month.", "We’ll find the herds."]}
        headingColor="text-white !font-semibold"
        italicClassName="text-[#E7B48A]"
        line="Tell us when you can travel, and we will place you where the herds usually are."
        image={img("1580145575237-75fec2a0320b", 2400)}
        textClassName="text-white/90"
        othersClassName="border-white/25 text-white"
        others={otherStyles(SLUG)}
        primary={{ label: "Plan my migration safari", href: contactHref(SLUG), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: "inline-flex min-h-[52px] items-center justify-center border border-white px-8 text-[14px] font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-white hover:text-ebony" }}
      />
    </div>
  );
}
