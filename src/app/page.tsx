import type { Metadata } from "next";
import TripsBand from "@/components/TripsBand";
import { popularTrips } from "@/content/trip-cards";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { Mail, MessageCircle, Route } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/home/SectionHeading";
import Carousel, { type CarouselItem } from "@/components/home/Carousel";
import Inspiration, { type Mood } from "@/components/home/Inspiration";
import DestinationTiles from "@/components/home/DestinationTiles";
import { HABIBI } from "@/content/habibi";
import { img, publish, REPLY, site } from "@/content/site";
import { getTour, usd } from "@/content/tours";
import { getDestination, type Place } from "@/content/destinations";
import { getPost } from "@/content/journal";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// The previous homepage is kept in assets-src/previous-homepage/.

// First frame of the hero video (public/videos/hero-safari.mp4), shown until the video can play
const HERO = fs.existsSync(path.join(process.cwd(), "public/images/hero/hero-safari-poster.jpg")) ? "/images/hero/hero-safari-poster.jpg" : img("1782070584433-1f75fbe90aca", 2400);

// Shared section frame: 110px vertical padding on desktop, 72px on mobile, 6% sides, content up to 1240px.
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const body = "text-[17px] leading-[1.8] text-body";

// The price in the "Budget" card comes from a real trip, so it can never disagree with that trip’s page.
const guide = getTour("northern-circuit-classic-7-days");

// Find your inspiration: one photo and one line per travel style
const moods: Mood[] = [
  { pill: "Honeymoon", cta: "View honeymoon safaris", line: "Sundowners in Serengeti, then barefoot days on Zanzibar.", image: img("1707410436272-1bcc71ecafb3", 1400), alt: "Hot-air balloons drifting over a river at sunrise", href: "/travel-styles/honeymoons" },
  { pill: "Family", cta: "View family safaris", line: "Private guides and vehicles that move at your family’s pace.", image: img("1710077539513-6d0b9cf273e2", 1400), alt: "Open safari vehicle parked among green trees and long grass", href: "/travel-styles/family-safaris" },
  { pill: "Private luxury", cta: "View private luxury", line: "Exclusive camps, your own guide and complete privacy.", image: img("1782070584433-1f75fbe90aca", 1400), alt: "An elephant silhouetted against an orange sunset", href: "/travel-styles/private-luxury" },
  { pill: "Great Migration", cta: "View Great Migration", line: "In the right place for the calving and the river crossings.", image: img("1564101160531-4838e8a5f4e7", 1400), alt: "Wildebeest herds crossing a river", href: "/travel-styles/great-migration" },
  { pill: "Friends & groups", cta: "View friends & small groups", line: "Travel with your crew, or join a small group and share the cost.", image: img("1507088164404-020d1e905959", 1400), alt: "A pride of lionesses walking together through dry grass", href: "/travel-styles/friends-and-small-groups" },
  { pill: "Zanzibar", cta: "View Zanzibar", line: "Stone Town, spice farms and white-sand beaches.", image: img("1575999502951-4ab25b5ca889", 1400), alt: "Turquoise water and a white-sand beach on Zanzibar", href: "/destinations/zanzibar" },
  ...(publish.habibi ? [{ pill: "Habibi in Serengeti", cta: "View Habibi in Serengeti", line: "Arabic-speaking guides, halal meals and prayer times respected.", image: HABIBI.hero.image, alt: HABIBI.hero.alt.en, href: "/habibi-in-serengeti" }] : []),
];

// Destination tiles (6 places; DestinationTiles draws the first and sixth large)
const tiles = ["serengeti", "maasai-mara", "bwindi", "kilimanjaro", "volcanoes", "zanzibar"].map((s) => getDestination(s)).filter((d): d is Place => !!d);

// Before you travel.
// Each card opens its own journal article; a wrong slug stops the build instead of leaving a broken link.
const article = (slug: string, hash = "") => {
  if (!getPost(slug)) throw new Error(`Before you travel: no journal post "${slug}"`);
  return `/journal/${slug}${hash}`;
};
const faqCards: CarouselItem[] = [
  { label: "Budget", title: "How much does a safari cost?", text: guide && guide.price > 0 ? `From about ${usd(guide.price)} per person for ${guide.days} days on the northern circuit.` : "Where the money goes on a safari, and where you can save.", href: article("tanzania-safari-cost"), image: img("1518459384564-ecfd8e80721f", 900), alt: "Wildebeest grazing on open golden plains", cta: "Read the guide" },
  { label: "Seasons", title: "When is the best time to go?", text: "All year. June to October for river crossings, January to March for calving.", href: article("best-time-to-visit-tanzania"), image: img("1664793484534-497c51a08efb", 900), alt: "Zebras on green plains in the wet season", cta: "Read the guide" },
  { label: "Families", title: "Are safaris good for children?", text: "Yes. A private vehicle and guide let us set the pace for your family.", href: article("tanzania-safari-with-kids"), image: img("1538209647246-bb82d2e4b372", 900), alt: "A tower of giraffes standing on the savanna", cta: "Read the guide" },
  { label: "Insurance", title: "Do I need travel insurance?", text: "Yes. Since 1 October 2026 visitors must buy the government policy, about $44.", href: article("tanzania-mandatory-travel-insurance"), image: img("1631646109248-a7264aae1790", 900), alt: "Acacia trees in front of Mount Kilimanjaro", cta: "Read the guide" },
  { label: "Your price", title: "What is included?", text: "Private 4x4 and guide, lodges and meals, park fees and airport transfers.", href: article("tanzania-safari-cost", "#what-is-not-included"), image: img("1580145575237-75fec2a0320b", 900), alt: "Safari vehicles among wildebeest herds", cta: "Read the guide" },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO: what we sell, then two buttons */}
      <HomeHero poster={HERO} />

      {/* TRIPS: what we sell comes first */}
      <TripsBand grid title="Most curated" italic="safaris" cards={popularTrips(6)} more="View all safaris" />

      {/* 2. WHO WE ARE, in two sentences */}
      <section id="story" aria-labelledby="story-title" className={`bg-linen ${pad}`}>
        <div className={`${inner} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHeading id="story-title" title="Safari specialists" italic="at home in Africa" script />
            <p className={`${body} mt-8`}>We craft private journeys across Tanzania, Kenya, Uganda and Rwanda, alongside unforgettable Kilimanjaro climbs and Zanzibar escapes. From iconic wildlife destinations and UNESCO World Heritage Sites to secluded wilderness camps, exceptional lodges and breathtaking beaches, we invite you to discover Africa beyond the ordinary.</p>
            <p className={`${body} mt-5`}>Tell us when you wish to travel and what inspires you most. We’ll carefully select the destinations, accommodations and pace that suit your interests, refining every detail until your journey feels entirely your own.</p>
            <Link href="/about" className="text-link mt-8 inline-block">Our story</Link>
          </div>
          <div className="relative pb-[120px] sm:pb-[100px]">
            <div className="relative h-[340px] w-[82%] overflow-hidden sm:h-[440px]">
              <Image src="/images/wildlife/lioness-in-acacia-tree.jpg" alt="A lioness resting in a lone acacia tree on the savanna" fill sizes="(min-width:1024px) 40vw, 82vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 h-[200px] w-[44%] overflow-hidden border-[10px] border-linen sm:h-[240px]">
              <Image src="/images/wildlife/leopard-maasai-mara.jpg" alt="A leopard resting in the grass" fill sizes="(min-width:1024px) 22vw, 44vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (the one olive band). Fills one screen under the 101px header (at most 680px), growing only if the text needs it.
          Phones: the photo shrinks with the screen height and is left out on short phones, so the steps and button stay in view. */}
      <section aria-labelledby="tailor-title" className="grid bg-olive lg:min-h-[min(calc(100svh-101px),680px)] lg:grid-cols-2">
        <div className="relative overflow-hidden h-[clamp(120px,calc(100svh-680px),260px)] max-lg:[@media(max-height:760px)]:hidden lg:h-auto">
          {/* the giraffe sits right of centre, under the sun: keep it in the crop at every width */}
          <Image src="/images/hero/giraffe-sunset-planning.jpg" alt="A giraffe silhouetted against the setting sun above the trees" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[55%_60%]" />
        </div>
        <div className="flex flex-col justify-center px-[6%] py-8 lg:px-[8%] lg:py-[clamp(28px,6vh,64px)]">
          <SectionHeading id="tailor-title" title="How planning" italic="with us works" light />
          <p className="mt-4 max-w-[520px] text-[16px] leading-[1.6] text-linen lg:mt-[clamp(14px,2.5vh,24px)] lg:text-[17px]">No online checkout and no set departures. One person plans the trip with you from start to finish.</p>
          <ol className="mt-6 space-y-3.5 lg:mt-[clamp(18px,3.5vh,32px)] lg:space-y-[clamp(12px,2vh,20px)]">
            {([
              [MessageCircle, "Tell us your month, who is travelling and what you would love to see."],
              [Mail, `We reply ${REPLY} with first ideas and a price. It is free.`],
              [Route, "We change the route, camps and length with you until it is right. Then you book."],
            ] as const).map(([Icon, s]) => (
              <li key={s} className="flex items-start gap-5">
                <Icon aria-hidden className="h-7 w-7 shrink-0 text-[#FDFCFA] lg:h-8 lg:w-8" strokeWidth={1.4} />
                <span className="text-[16px] leading-[1.5] text-linen lg:text-[17px]">{s}</span>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="btn-light mt-7 self-start lg:mt-[clamp(20px,4vh,40px)]">Start planning</Link>
        </div>
      </section>

      {/* 5. WAYS TO TRAVEL */}
      <section className={`bg-linen ${pad}`}>
        <div className={inner}>
          <Inspiration moods={moods} />
        </div>
      </section>

      {/* 6. PLACES */}
      <section aria-labelledby="dest-title" className={`bg-linen ${pad} pt-0 lg:pt-0`}>
        <div className={inner}>
          <div className="mb-8 grid gap-6 lg:mb-10 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="dest-title" title="Explore" italic="our destinations" />
            <p className={`${body} lg:max-w-[480px] lg:justify-self-end`}>From Serengeti and Maasai Mara to the gorilla forests and the Indian Ocean: where each place is at its best, and how they fit together in one trip.</p>
          </div>
          <DestinationTiles places={tiles} />
          <div className="mt-10 flex flex-col items-center gap-8 text-center">
            <Link href="/destinations" className="btn-secondary">All destinations</Link>
          </div>
        </div>
      </section>

      {/* 7. THE FOUNDER: shown when site.founder is filled in (content/site.ts) */}
      {site.founder && (
        <section aria-labelledby="who-title" className={`bg-linen ${pad} pt-0 lg:pt-0`}>
          <div className={`${inner} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div className="relative h-[420px] overflow-hidden bg-tint sm:h-[560px]">
              <Image src={site.founder.photo} alt={`${site.founder.name}, ${site.founder.role}`} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div>
              <SectionHeading id="who-title" title="Planned by people" italic="who live here" />
              {site.founder.letter.map((p) => <p key={p} className={`${body} mt-5`}>{p}</p>)}
              <p className="mt-6 font-serif text-[24px] text-ink">{site.founder.name}</p>
              <p className="text-[15px] text-stone">{site.founder.role}</p>
              <Link href="/about" className="btn-secondary mt-8">Our story</Link>
            </div>
          </div>
        </section>
      )}

      {/* A GUEST REVIEW: only a real one, from site.review */}
      {site.review && (
        <section aria-labelledby="reviews-title" className={`bg-linen ${pad} pt-0 text-center lg:pt-0`}>
          <div className="mx-auto max-w-[860px]">
            <SectionHeading id="reviews-title" title="What our guests" italic="say" center />
            <blockquote className="mt-10 font-serif text-[30px] italic leading-[1.35] text-ink">“{site.review.quote}”</blockquote>
            <p className="mt-6 text-[15px] text-stone">{site.review.name}, {site.review.country}</p>
            {site.rating && <a href={site.rating.url} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-block">{site.rating.score} from {site.rating.count} reviews on {site.rating.platform}</a>}
          </div>
        </section>
      )}

      {/* 8. BEFORE YOU TRAVEL */}
      <section aria-labelledby="before-title" className={`border-y border-line bg-linen ${pad}`}>
        <div className={inner}>
          <Carousel
            label="question"
            heading={<SectionHeading id="before-title" title="Before you" italic="travel" />}
            items={faqCards}
            footer={<Link href="/faqs" className="btn-secondary">All questions</Link>}
          />
        </div>
      </section>

      {/* 9. CLOSING */}
      <section aria-labelledby="closing-title" className="relative isolate overflow-hidden px-[6%] py-[72px] text-center lg:py-[96px]">
        <Image src={img("1782070584433-1f75fbe90aca", 2400)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/50" />
        <SectionHeading id="closing-title" title="Your Africa starts" italic="with a conversation" light center />
        <Link href="/contact" className="btn-light mt-10">Plan your journey</Link>
      </section>
    </>
  );
}
