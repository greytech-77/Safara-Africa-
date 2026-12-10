// Group safaris: one private safari for a whole party (friends, families, clubs, celebrations, charity climbs).
// Homepage colours (ink, gold, sand on linen; espresso only on the main buttons). Group sizes, rates and payment terms stay [PLACEHOLDER].
import Image from "next/image";
import Link from "next/link";
import { Car, Check, Split, Tent, UserRound } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleTours, styleWhatsApp, themeVars, toCard } from "@/content/style-pages";

export const metadata = styleMetadata("group-safaris");

const SLUG = "group-safaris" as const;
const theme = themeVars({ accent: "#2B2620", accentSoft: "#F1EADF", surface: "#FAF7F2", radius: "8px", buttonRadius: "4px", label: "#8A6532" });
const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const gold = "text-gold-dark";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[4px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[4px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";
const A = (f: string) => `/images/accomodations/${f}`;

const groups = [
  { pill: "Friends", title: "Old friends, one big trip", text: "Game drives by day and long evenings around the fire. We pick camps where your tents are close together and there is space to gather at the end of the day.", image: A("melriaserengetiview.jpg"), alt: "A sunken fire pit with seats looking over the plains" },
  { pill: "Families together", title: "Three generations, one safari", text: "Grandparents, parents and children on the same trip, with comfortable lodges, shorter days and room for everyone to rest. Families with young children can also see our family safaris.", image: img("1710077539513-6d0b9cf273e2", 1200), alt: "An open safari vehicle among green trees and long grass" },
  { pill: "Clubs and societies", title: "Shared interests, planned in", text: "Photography clubs, birding groups and alumni trips: tell us what the group most wants to see, and we plan the parks, the season and the time in the field around it.", image: img("1507088164404-020d1e905959", 1200), alt: "A pride of lionesses walking together through dry grass" },
  { pill: "Celebrations", title: "A birthday or anniversary to remember", text: "A milestone birthday, an anniversary or a reunion. We can plan a private dinner, a sundowner or a balloon flight for the whole party.", image: A("four season night.jpg"), alt: "A candlelit table and lanterns beside a pool at sunset" },
  { pill: "Charity climbs", title: "Kilimanjaro together", text: "Groups of friends and charity climbers often take the Machame route. A few days on safari afterwards is a good way to celebrate the summit.", image: img("1489392191049-fc10c97e64b6", 1200), alt: "Snow-capped Mount Kilimanjaro above the clouds and plains" },
];

const how = [
  { icon: Car, title: "Enough vehicles for everyone", text: "We split the group across vehicles, each with its own guide, so everyone has a good view." },
  { icon: UserRound, title: "One planner for the group", text: "Send us who is coming. We plan the trip as one and answer everyone’s questions." },
  { icon: Tent, title: "Camps that suit a group", text: "Camps with enough tents close together, and small camps a group can book on its own where available." },
  { icon: Split, title: "Room to split up", text: "Some can take a balloon flight while others rest, or add Zanzibar at the end. The plan can divide and meet again." },
];

const needs = ["Who is coming, with ages", "Your dates, and any late arrivals or early departures", "A budget range per person", "What the group most wants to see"];

const faqs = [
  ["Do we share the safari with other travellers?", "No. The vehicles, guides and plan are for your group only."],
  ["Can some of us arrive later or leave early?", "Tell us who is arriving and leaving when, and we plan transfers and the route around it."],
  ["What is the largest group you can take?", "[PLACEHOLDER] Largest group size and number of vehicles, to be confirmed by the Safara team."],
  ["How do deposits and payments work for a group?", "[PLACEHOLDER] Group deposit and payment terms, to be confirmed by the Safara team."],
];

export default function GroupPage() {
  const journeys = styleTours(SLUG).map(toCard);
  const review = STYLE_REVIEWS[SLUG];

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={img("1580145575237-75fec2a0320b", 2400)}
        alt="Three safari vehicles among wildebeest herds on the plains"
        title="Group"
        italic="safaris"
        line="Friends, families and clubs on one private safari."
        primary={{ label: "Plan a group safari", href: contactHref(SLUG) }}
        secondary={{ label: "See group journeys", href: "#journeys" }}
      />

      {/* 2. YOUR GROUP, ONLY YOUR GROUP */}
      <section aria-labelledby="intro-title" className={`${pad} text-center`}>
        <div className="mx-auto max-w-[760px]">
          <SectionHeading id="intro-title" title="Your group," italic="and only your group" center italicClassName={gold} />
          <p className="mt-6 text-[18px] font-light leading-[1.8] text-body">A group safari with Safara is a private trip for the people you choose. Vehicles, guides and camps are booked for your party, so nobody shares with strangers and the plan fits everyone who is coming.</p>
        </div>
      </section>

      {/* 3. WHO TRAVELS TOGETHER */}
      <section aria-labelledby="who-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <SectionHeading id="who-title" title="Who travels" italic="together" center italicClassName={gold} className="mb-10" />
          <InteractiveShowcase
            label="Kinds of group"
            listClassName="no-scrollbar -mx-[6vw] flex gap-2.5 overflow-x-auto px-[6vw] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
            buttonClassName="min-h-[48px] shrink-0 rounded-[4px] border border-line-strong bg-linen px-5 text-[15px] text-ink transition-colors hover:bg-white aria-pressed:bg-ink aria-pressed:text-white"
            panelClassName="mt-10"
            items={groups.map((g) => ({
              id: g.pill,
              button: g.pill,
              panel: (
                <div className="grid gap-8 rounded-[8px] bg-linen p-5 md:grid-cols-2 md:items-center md:gap-12 md:p-8">
                  <div className="relative h-[260px] overflow-hidden rounded-[6px] md:h-[400px]"><Image src={g.image} alt={g.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></div>
                  <div className="md:pr-6">
                    <h3 className="font-serif text-[34px] font-medium leading-tight text-ink">{g.title}</h3>
                    <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{g.text}</p>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 4. HOW A GROUP SAFARI WORKS */}
      <section aria-labelledby="how-title" className={pad}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
          <SectionHeading id="how-title" title="How a group" italic="safari works" italicClassName={gold} />
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {how.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sand"><Icon aria-hidden size={22} strokeWidth={1.5} className="text-ink" /></span>
                <span>
                  <span className="block font-serif text-[24px] text-ink">{title}</span>
                  <span className="mt-1 block text-[16px] font-light leading-[1.7] text-body">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. GETTING STARTED (espresso band) */}
      <section aria-labelledby="start-title" className={`bg-espresso ${pad} text-linen`}>
        <div className={`${inner} grid gap-10 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHeading id="start-title" title="Getting" italic="started" light italicClassName="text-[#F0E2C8]" />
            <p className="mt-6 max-w-[500px] text-[17px] font-light leading-[1.8] text-linen/90">Prices depend on the size of the group, the season and the camps. [PLACEHOLDER] Group rates, to be confirmed by the Safara team.</p>
            <Link href={contactHref(SLUG)} className="mt-8 inline-flex min-h-[50px] items-center justify-center rounded-[4px] bg-linen px-[30px] text-[15px] text-ink transition-colors hover:bg-sand">Plan a group safari</Link>
          </div>
          <div>
            <p className="text-[13px] uppercase tracking-[0.16em] text-[#F0E2C8]">What we need from you</p>
            <ul className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {needs.map((n) => (
                <li key={n} className="flex items-center gap-4 py-4 font-serif text-[22px] md:text-[24px]">
                  <Check aria-hidden size={20} strokeWidth={1.6} className="shrink-0 text-[#F0E2C8]" />{n}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. GROUP JOURNEYS (tours whose "ideal for" mentions groups) */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={pad}>
          <div className={inner}>
            <JourneyCarousel arrows="soft-circle" heading={<SectionHeading id="journeys-title" title="Group" italic="journeys" italicClassName={gold} />} items={journeys} footer={<Link href="/tours" className={btnLine}>All journeys</Link>} />
          </div>
        </section>
      )}

      {/* 7. REVIEW (hidden until real) + QUESTIONS GROUPS ASK */}
      <section aria-labelledby="faq-title" className={`bg-sand ${pad}`}>
        <div className={`${inner} grid gap-10 ${review ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16" : ""}`}>
          {review && (
            <figure className="h-fit rounded-[8px] bg-linen p-8">
              <blockquote className="font-serif text-[26px] italic leading-[1.4] text-ink">“{review.quote}”</blockquote>
              <figcaption className="mt-5 text-[14px] text-gold-dark">{review.name} · {review.trip}</figcaption>
            </figure>
          )}
          <div>
            <SectionHeading id="faq-title" title="Questions" italic="groups ask" italicClassName={gold} className="mb-10" />
            <dl className="grid gap-4 md:grid-cols-2">
              {faqs.map(([q, a]) => (
                <div key={q} className="rounded-[8px] bg-linen p-7">
                  <dt className="font-serif text-[24px] leading-snug text-ink">{q}</dt>
                  <dd className="mt-3 text-[16px] font-light leading-[1.75] text-body">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 8. CLOSING */}
      <ClosingCTA
        heading={["Bring everyone", "along"]}
        italicClassName={gold}
        line="Tell us who is coming and when. We reply within one working day with ideas for your group."
        textClassName="text-body"
        othersClassName="border-[#E6DCCD] text-ink"
        others={otherStyles(SLUG)}
        primary={{ label: "Plan a group safari", href: contactHref(SLUG), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: btnLine }}
      />
    </div>
  );
}
