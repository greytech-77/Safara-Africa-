import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import { MapPin, Compass, ConciergeBell, type LucideIcon } from "lucide-react";
import HomeHero from "@/components/HomeHero";
import SectionHeading from "@/components/home/SectionHeading";
import Carousel, { type CarouselItem } from "@/components/home/Carousel";
import Inspiration, { type Mood } from "@/components/home/Inspiration";
import DestinationTiles from "@/components/home/DestinationTiles";
import { HABIBI } from "@/content/habibi";
import { img, site } from "@/content/site";
import { tours, usd } from "@/content/tours";
import { getDestination } from "@/content/destinations";
import { getPost } from "@/content/journal";

// The previous homepage is kept in assets-src/previous-homepage/.

// First frame of the hero video (public/videos/hero-safari.mp4), shown until the video can play
const HERO = fs.existsSync(path.join(process.cwd(), "public/images/hero/hero-safari-poster.jpg")) ? "/images/hero/hero-safari-poster.jpg" : img("1782070584433-1f75fbe90aca", 2400);

// Shared section frame: 110px vertical padding on desktop, 72px on mobile, 6% sides, content up to 1240px.
const pad = "px-[6%] py-[72px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const body = "text-[17px] font-light leading-[1.8] text-body";

// 3.5 Journeys in Tanzania, from the tours data. A journey without a real price is left out.
const journeys: CarouselItem[] = tours
  .filter((t) => t.country === "Tanzania" && t.price > 0)
  .map((t) => ({
    href: `/tours/${t.slug}`,
    image: img(t.image, 900),
    alt: t.title,
    label: t.type,
    title: t.title,
    meta: `${t.days} ${t.days === 1 ? "day" : "days"} · from ${usd(t.price)} per person`,
    cta: "Discover",
  }));

// 3.6 Find your inspiration: one photo and one line per travel style
const moods: Mood[] = [
  { pill: "Honeymoon", line: "Sundowners in the Serengeti, then barefoot days on Zanzibar.", image: img("1707410436272-1bcc71ecafb3", 1400), alt: "Hot-air balloons drifting over a river at sunrise", href: "/travel-styles/honeymoons" },
  { pill: "Family", line: "Private guides and vehicles that move at your family’s pace.", image: img("1710077539513-6d0b9cf273e2", 1400), alt: "Open safari vehicle parked among green trees and long grass", href: "/travel-styles/family-safaris" },
  { pill: "Private luxury", line: "Exclusive camps, your own guide and complete privacy.", image: img("1779218449605-792bf0bef5e0", 1400), alt: "Open-sided lodge lounge with armchairs under a thatched roof", href: "/travel-styles/private-luxury" },
  { pill: "Great Migration", line: "In the right place for the calving and the river crossings.", image: img("1564101160531-4838e8a5f4e7", 1400), alt: "Wildebeest herds crossing a river", href: "/travel-styles/great-migration" },
  { pill: "Fly-in", line: "Link the parks and the coast by light aircraft.", image: img("1707410436217-9ac6188cd762", 1400), alt: "A hot-air balloon above acacia trees on the plains", href: "/travel-styles/fly-in-safaris" },
  { pill: "Group", line: "Friends, families and clubs on one private safari.", image: img("1507088164404-020d1e905959", 1400), alt: "A pride of lionesses walking together through dry grass", href: "/travel-styles/group-safaris" },
  { pill: "Zanzibar", line: "Stone Town, spice farms and white-sand beaches.", image: img("1575999502951-4ab25b5ca889", 1400), alt: "Turquoise water and a white-sand beach on Zanzibar", href: "/destinations/zanzibar" },
  { pill: "Habibi in Serengeti", line: "Arabic-speaking guides, halal meals and prayer times respected.", image: HABIBI.hero.image, alt: "Safari vehicles among wildebeest herds on the Serengeti plains", href: "/habibi-in-serengeti" },
];

// 3.7 Destination mosaic
// Destination tiles (8 places, the first and sixth large)
const tiles = ["serengeti", "ngorongoro", "kilimanjaro", "zanzibar", "tarangire", "nyerere", "ruaha", "uganda"].map((s) => getDestination(s)!);
const also = ["lake-manyara", "rwanda", "kenya"].map((s) => getDestination(s)).filter((d) => !!d);

// 3.8 Values strip
const values: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: MapPin, t: "Local", d: "A family team based in Arusha" },
  { icon: Compass, t: "Specialist", d: "Tanzania, in every season" },
  { icon: ConciergeBell, t: "At your service", d: "Tailored for you, start to finish" },
];

// 3.11 Guest review. Never invent one: the section stays hidden until a real review is added here.
const REVIEW = null as { quote: string; name: string; country: string } | null;

// 3.12 Before you travel. Prices checked against the tours data (northern circuit 7 days $1,700; Tarangire day trip $220).
// Each card opens its own journal article; a wrong slug stops the build instead of leaving a broken link.
const article = (slug: string, hash = "") => {
  if (!getPost(slug)) throw new Error(`Before you travel: no journal post "${slug}"`);
  return `/journal/${slug}${hash}`;
};
const faqCards: CarouselItem[] = [
  { label: "Budget", title: "How much does a safari cost?", text: "From about $1,700 per person for 7 days on the northern circuit; day trips from $220.", href: article("tanzania-safari-cost"), image: img("1518459384564-ecfd8e80721f", 900), alt: "Wildebeest grazing on open golden plains", cta: "Read the guide" },
  { label: "Seasons", title: "When is the best time to go?", text: "All year. June to October for river crossings, January to March for calving.", href: article("best-time-to-visit-tanzania"), image: img("1664793484534-497c51a08efb", 900), alt: "Zebras on green plains in the wet season", cta: "Read the guide" },
  { label: "Families", title: "Are safaris good for children?", text: "Yes. A private vehicle and guide let us set the pace for your family.", href: article("tanzania-safari-with-kids"), image: img("1538209647246-bb82d2e4b372", 900), alt: "A tower of giraffes standing on the savanna", cta: "Read the guide" },
  { label: "Insurance", title: "Do I need travel insurance?", text: "Yes. Since 1 October 2026 visitors must buy the government policy, about $44.", href: article("tanzania-mandatory-travel-insurance"), image: img("1631646109248-a7264aae1790", 900), alt: "Acacia trees in front of Mount Kilimanjaro", cta: "Read the guide" },
  { label: "Your price", title: "What is included?", text: "Private 4x4 and guide, lodges and meals, park fees and airport transfers.", href: article("tanzania-safari-cost", "#what-is-not-included"), image: img("1580145575237-75fec2a0320b", 900), alt: "Safari vehicles among wildebeest herds", cta: "Read the guide" },
];

export default function Home() {
  return (
    <>
      {/* 3.1 HERO */}
      <HomeHero poster={HERO} next="opening" />

      {/* 3.2 OPENING LINE */}
      <section id="opening" className={`bg-linen ${pad} text-center`}>
        <p className="mx-auto max-w-[820px] font-serif text-[28px] italic leading-[1.3] text-ink sm:text-[34px]">Africa moves to an older rhythm. Come and hear it.</p>
        <Link href="/contact" className="btn-primary mt-10">Plan your journey</Link>
      </section>

      {/* 3.3 OUR STORY */}
      <section aria-labelledby="story-title" className={`bg-linen ${pad} pt-0 lg:pt-0`}>
        <div className={`${inner} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHeading id="story-title" title="Safari specialists" italic="born in Arusha" />
            <p className={`${body} mt-8`}>From the thunder of the Great Migration across golden plains to the hush of misty mountain forests where gorillas live, East Africa shows itself slowly, to those who take the time.</p>
            <p className={`${body} mt-5`}>At {site.name}, we create private, unhurried safaris led by guides who read the land like an old friend. All you have to do is be there.</p>
            <Link href="/destinations/tanzania" className="text-link mt-8 inline-block">Discover Tanzania</Link>
          </div>
          <div className="relative pb-[120px] sm:pb-[100px]">
            <div className="relative h-[340px] w-[82%] overflow-hidden sm:h-[440px]">
              <Image src={img("1787250230779-562abca4ddf5", 1200)} alt="A lone acacia tree on golden savanna" fill sizes="(min-width:1024px) 40vw, 82vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 h-[200px] w-[44%] overflow-hidden border-[10px] border-linen sm:h-[240px]">
              <Image src="/images/wildlife/leopard-maasai-mara.jpg" alt="A leopard resting in the Maasai Mara" fill sizes="(min-width:1024px) 22vw, 44vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 3.4 YOUR TAILOR-MADE JOURNEY (the one olive band) */}
      <section aria-labelledby="tailor-title" className="grid bg-olive lg:grid-cols-2">
        <div className="relative min-h-[320px] lg:min-h-[560px]">
          <Image src={img("1710077539513-6d0b9cf273e2", 1600)} alt="Open safari vehicle parked among green trees and long grass" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col justify-center px-[6%] py-[72px] lg:px-[8%] lg:py-[110px]">
          <SectionHeading id="tailor-title" title="Your tailor-made" italic="journey" light />
          <p className="mt-6 max-w-[520px] text-[17px] font-light leading-[1.8] text-linen/90">Every Safara journey starts from scratch: your dates, your pace and the moments you care about, planned by our team in Arusha.</p>
          <ol className="mt-8 space-y-5">
            {[
              "Tell us what you dream of seeing, and when",
              "Receive a free proposal from Arusha within one working day",
              "Travel with your own guide, and our team a WhatsApp away",
            ].map((s, n) => (
              <li key={s} className="flex items-baseline gap-5">
                <span aria-hidden className="w-8 shrink-0 font-serif text-[34px] italic leading-none text-[#E4D3B4]">{n + 1}</span>
                <span className="text-[17px] font-light leading-[1.6] text-linen">{s}</span>
              </li>
            ))}
          </ol>
          <Link href="/contact" className="btn-light mt-10 self-start">Start planning</Link>
        </div>
      </section>

      {/* 3.5 OUR JOURNEYS IN TANZANIA (fits one 1440×800 screen) */}
      <section aria-labelledby="journeys-title" className="bg-sand px-[6%] py-[72px] lg:py-[44px]">
        <div className={inner}>
          <Carousel
            label="journey"
            compact
            heading={<SectionHeading id="journeys-title" title="Our journeys" italic="in Tanzania" />}
            items={journeys}
            footer={<Link href="/tours" className="btn-secondary">All {tours.length} journeys</Link>}
          />
        </div>
      </section>

      {/* 3.6 FIND YOUR INSPIRATION */}
      <section className={`bg-linen ${pad}`}>
        <div className={inner}>
          <Inspiration moods={moods} />
        </div>
      </section>

      {/* 3.7 EXPLORE OUR DESTINATIONS */}
      <section aria-labelledby="dest-title" className={`bg-linen ${pad} pt-0 lg:pt-0`}>
        <div className={inner}>
          <div className="mb-10 grid gap-6 lg:mb-12 lg:grid-cols-2 lg:items-end">
            <SectionHeading id="dest-title" title="Explore" italic="our destinations" />
            <p className={`${body} lg:max-w-[480px] lg:justify-self-end`}>From the plains of the north to the islands of the Indian Ocean, we know every park and beach we send you to.</p>
          </div>
          <DestinationTiles places={tiles} />
          <div className="mt-10 flex flex-col items-center gap-8 text-center">
            <p className="text-[15px] text-stone">
              Also:{" "}
              {also.map((d, n) => (
                <span key={d.slug}>
                  {n > 0 && <span aria-hidden> · </span>}
                  <Link href={`/destinations/${d.slug}`} className="text-ink underline decoration-gold-light decoration-1 underline-offset-4 hover:decoration-ink">{d.name.replace(" National Park", "")}</Link>
                </span>
              ))}
            </p>
            <Link href="/destinations" className="btn-secondary">All destinations</Link>
          </div>
        </div>
      </section>

      {/* 3.8 VALUES STRIP */}
      <section aria-label="Why travel with Safara" className="bg-linen px-[6%]">
        <ul className={`${inner} grid gap-10 border-y border-line py-14 sm:grid-cols-3 sm:gap-6`}>
          {values.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex flex-col items-center text-center">
              <Icon aria-hidden size={30} strokeWidth={1} className="text-gold" />
              <h3 className="mt-4 font-serif text-[27px] font-medium leading-tight text-ink">{t}</h3>
              <p className="mt-1.5 text-[16px] font-light text-body">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3.9 WHO WE ARE */}
      <section aria-labelledby="who-title" className={`bg-linen ${pad}`}>
        <div className={`${inner} grid items-center gap-12 lg:grid-cols-2 lg:gap-20`}>
          {/* [PLACEHOLDER] founder portrait: add public/images/team/founder.jpg and swap this block for an <Image> */}
          <div role="img" aria-label="Founder portrait (to be added)" className="grid h-[420px] place-items-center bg-sand text-center text-[15px] text-stone sm:h-[560px]">
            [PLACEHOLDER] Founder portrait
          </div>
          <div>
            <p className="eyebrow">Who we are</p>
            <SectionHeading id="who-title" title="Planned by people" italic="who live here" className="mt-4" />
            <p className={`${body} mt-8`}>[PLACEHOLDER] A short letter from the founder: why Safara started, what a Safara safari feels like, and the promise to every guest.</p>
            <p className="mt-6 font-serif text-[24px] italic text-ink">Karibuni.</p>
            <p className="mt-2 text-[15px] text-stone">[PLACEHOLDER] Founder name, signed in script</p>
            <Link href="/about" className="btn-secondary mt-10">Our story</Link>
          </div>
        </div>
      </section>

      {/* 3.11 WHAT OUR GUESTS SAY: only with a real review */}
      {REVIEW && (
        <section aria-labelledby="reviews-title" className={`bg-linen ${pad} text-center`}>
          <div className="mx-auto max-w-[860px]">
            <SectionHeading id="reviews-title" title="What our guests" italic="say" center />
            <blockquote className="mt-10 font-serif text-[30px] italic leading-[1.35] text-ink">“{REVIEW.quote}”</blockquote>
            <p className="mt-6 text-[15px] text-stone">{REVIEW.name}, {REVIEW.country}</p>
            <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className="text-link mt-6 inline-block">See all reviews</a>
          </div>
        </section>
      )}

      {/* 3.12 BEFORE YOU TRAVEL */}
      <section aria-labelledby="before-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <Carousel
            label="question"
            heading={<SectionHeading id="before-title" title="Before you" italic="travel" />}
            items={faqCards}
            footer={<Link href="/faqs" className="btn-secondary">All questions</Link>}
          />
        </div>
      </section>

      {/* 3.13 CLOSING CALL TO ACTION */}
      <section aria-labelledby="closing-title" className="relative isolate overflow-hidden px-[6%] py-[120px] text-center lg:py-[160px]">
        <Image src={img("1782070584433-1f75fbe90aca", 2400)} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/45" />
        <SectionHeading id="closing-title" title="Your Africa starts" italic="with a conversation" light center />
        <Link href="/contact" className="btn-light mt-10">Plan your journey</Link>
      </section>
    </>
  );
}
