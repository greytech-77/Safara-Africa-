// Family safaris: warm, playful, reassuring. Homepage colours (ink, gold, sand on linen; espresso only on the main buttons), rounded photos and cards, pill buttons.
import Image from "next/image";
import Link from "next/link";
import { Car, Clock, Tent, UtensilsCrossed } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import { getLodge, lodgeImg } from "@/content/lodges";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleTours, styleWhatsApp, themeVars, toCard } from "@/content/style-pages";

export const metadata = styleMetadata("family-safaris");

const SLUG = "family-safaris" as const;
const SAND = "#F1EADF";
const theme = themeVars({ accent: "#2B2620", accentSoft: SAND, surface: "#FAF7F2", radius: "18px", buttonRadius: "40px", label: "#8A6532" });
const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[40px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[40px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";
const terra = "text-gold-dark"; // small accents
const A = (f: string) => `/images/${f}`;

// TO CHECK: age-by-age text, to be reviewed by the Safara team.
const ages = [
  { pill: "Little ones", sub: "under 6", title: "Short drives, long naps", text: "We keep drives short and plan around naps and meals, with camps that have space to play and a pool for the hot afternoons. Your own vehicle means you can stop whenever you need to.", love: ["Spotting giraffes", "Pool time", "Picnics in the bush"], image: A("wildlife/warthog-family.jpg"), alt: "A warthog family trotting across the grass" },
  { pill: "Young explorers", sub: "6 to 12", title: "Every drive a discovery", text: "Guides who love children turn each drive into a game: tracks to read, birds to tick off and the Big Five to find. Some camps run programmes just for young explorers.", love: ["Tracks and footprints", "A Big Five checklist", "Junior ranger time"], image: img("1664793484534-497c51a08efb", 1200), alt: "Zebras standing together on green plains" },
  { pill: "Teens", sub: "13 and up", title: "A real expedition", text: "Walking safaris where camps allow them, a balloon flight at sunrise, snorkelling on the coast: days that feel like a real adventure, and stories to take home.", love: ["Walking safaris", "Balloon flights", "Snorkelling"], image: img("1707410436217-9ac6188cd762", 1200), alt: "A hot-air balloon above acacia trees on the plains" },
  { pill: "Grandparents too", sub: "", title: "Three generations, one pace", text: "Comfortable lodges, shorter days and plenty of rest. A private vehicle lets everyone see the same lion, from the youngest to the oldest.", love: ["Comfortable lodges", "Gentle days", "Sundowners together"], image: A("accomodations/melriaserengetiview.jpg"), alt: "A sunken fire pit with seats looking over the plains" },
];

const day = [
  ["6:30", "Hot chocolate at sunrise"],
  ["7:00", "Morning game drive"],
  ["11:00", "Pool, lunch and a rest"],
  ["15:30", "Junior ranger time"],
  ["16:30", "Afternoon drive and sundowner"],
  ["19:00", "Early family dinner"],
];

const adventures = [
  { title: "Footprint detectives", image: A("wildlife/warthog-family.jpg"), alt: "A warthog family on the move" },
  { title: "Maasai skills", image: A("accomodations/hadzabemoto.jpg"), alt: "A guide showing visitors how to make fire with sticks" },
  { title: "Star stories", image: A("accomodations/wildluxserengeti.jpg"), alt: "A glowing evening sky over a camp" },
  { title: "Snorkel and sand", image: A("accomodations/meliazanzaibarbeach1.jpg"), alt: "A white-sand beach and clear turquoise water" },
];

const peace = [
  { icon: Car, title: "Your own vehicle", text: "Stop when you want, for as long as you want." },
  { icon: Clock, title: "Shorter drives", text: "Routes with shorter legs and breaks built in, or a short flight instead of a long road." },
  { icon: Tent, title: "Family tents", text: "Family tents and connecting rooms, in camps that have them." },
  { icon: UtensilsCrossed, title: "Food they will eat", text: "Tell us what your children like, and we will let each camp know." },
];

const faqs = [
  ["Is there a minimum age?", "Children of all ages are welcome on a private safari. Some activities, such as walking safaris and balloon flights, have minimum ages that vary by camp."],
  ["Are the drives long?", "We keep drives short, with breaks built in, and can fly between parks to save time on the road."],
  ["What about health and vaccinations?", "[PLACEHOLDER] Children’s health and vaccination advice, written by the Safara team. Check with your doctor before you travel."],
  ["Can we add the beach?", "Yes. Zanzibar is a short flight from the parks, and a few days by the sea is a lovely way to end."],
];

// Feature tags come only from what the lodge data says (no unverified tags).
const tagsFor = (amenities: string[] = []) => [
  ...(amenities.some((a) => /family/i.test(a)) ? ["Family rooms"] : []),
  ...(amenities.some((a) => /pool/i.test(a)) ? ["Pool"] : []),
  ...(amenities.some((a) => /kids/i.test(a)) ? ["Kids’ programme"] : []),
];

export default function FamilyPage() {
  const journeys = styleTours(SLUG).map(toCard);
  const review = STYLE_REVIEWS[SLUG];
  const camps = [
    { slug: "four-seasons-safari-lodge-serengeti", image: A("accomodations/four season pool.jpg"), alt: "A plunge pool on a deck above the bush" },
    { slug: "tarangire-treetops", image: A("lodges/tarangire-treetops.jpg"), alt: "A treehouse room built around a baobab tree" },
    { slug: "gibbs-farm", image: "", alt: "" },
  ].map((c) => {
    const l = getLodge(c.slug)!;
    return { ...c, name: l.name, area: l.area, text: l.summary, tags: tagsFor(l.amenities), image: c.image || lodgeImg(l.image, 900), alt: c.alt || l.name };
  });

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={img("1710077539513-6d0b9cf273e2", 2400)}
        alt="An open safari vehicle among green trees and long grass"
        title="Family"
        italic="safaris"
        line="Private guides and vehicles that move at your family’s pace."
        primary={{ label: "Plan a family safari", href: contactHref(SLUG) }}
        secondary={{ label: "See family journeys", href: "#journeys" }}
      />

      {/* 3. MADE FOR EVERY AGE */}
      <section aria-labelledby="ages-title" className={`bg-[#F1EADF] ${pad}`}>
        <div className={inner}>
          <SectionHeading id="ages-title" title="Made for" italic="every age" center italicClassName={terra} className="mb-10" />
          <InteractiveShowcase
            label="Ages"
            listClassName="no-scrollbar -mx-[6vw] flex gap-2.5 overflow-x-auto px-[6vw] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
            buttonClassName="min-h-[48px] shrink-0 rounded-[40px] border border-line-strong bg-white px-5 text-[15px] text-ink transition-colors hover:bg-[#F1EADF] aria-pressed:bg-ink aria-pressed:text-white"
            panelClassName="mt-10"
            items={ages.map((a) => ({
              id: a.pill,
              button: <>{a.pill}{a.sub && <span className="opacity-80"> · {a.sub}</span>}</>,
              panel: (
                <div className="grid gap-8 rounded-[24px] bg-white p-5 md:grid-cols-2 md:items-center md:gap-12 md:p-8">
                  <div className="relative h-[260px] overflow-hidden rounded-[18px] md:h-[400px]"><Image src={a.image} alt={a.alt} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></div>
                  <div className="md:pr-6">
                    <h3 className="font-serif text-[34px] font-medium leading-tight text-ink">{a.title}</h3>
                    <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{a.text}</p>
                    <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-stone">They will love</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {a.love.map((l) => <li key={l} className={`rounded-[40px] bg-[#F1EADF] px-4 py-1.5 text-[14px] text-gold-dark`}>{l}</li>)}
                    </ul>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 4. A DAY ON A FAMILY SAFARI (timeline) */}
      <section aria-labelledby="day-title" className={pad}>
        <div className={`${inner} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHeading id="day-title" title="A day on a" italic="family safari" italicClassName={terra} />
            <p className="mt-6 max-w-[520px] text-[17px] font-light leading-[1.8] text-body">Early starts when the animals are busy, long breaks in the heat of the day, and back in camp in time for dinner. An example day; your guide shapes it around your family.</p>
            <div className="relative mt-8 h-[280px] overflow-hidden rounded-[18px] md:h-[360px]">
              <Image src={A("journal/how-many-days-serengeti-safari.jpg")} alt="Tents among acacia trees, with a zebra on the path" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ol className="relative self-center border-l-2 border-[#E6DCCD] pl-9">
            {day.map(([time, what]) => (
              <li key={time} className="relative py-5">
                <span aria-hidden className="absolute -left-[45px] top-[27px] size-4 rounded-full border-[3px] border-white bg-gold-dark shadow-[0_0_0_2px_#7E5B2C]" />
                <p className={`text-[15px] font-medium text-gold-dark`}>{time}</p>
                <p className="mt-1 font-serif text-[26px] leading-snug text-ink">{what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. LITTLE ADVENTURES, BIG MEMORIES (espresso band, round photos) */}
      <section aria-labelledby="adv-title" className={`bg-espresso ${pad} text-center`}>
        <div className={inner}>
          <SectionHeading id="adv-title" title="Little adventures," italic="big memories" light center italicClassName="text-[#F0E2C8]" />
          <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {adventures.map((a) => (
              <li key={a.title} className="flex flex-col items-center">
                <span className="relative block size-[140px] overflow-hidden rounded-full ring-4 ring-[#F1EADF]/25 md:size-[170px]"><Image src={a.image} alt={a.alt} fill sizes="170px" className="object-cover" /></span>
                <span className="mt-5 font-serif text-[24px] text-linen">{a.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-[15px] text-linen/85">Age limits for some activities vary by camp. We check them for you.</p>
        </div>
      </section>

      {/* 6. PEACE OF MIND FOR PARENTS */}
      <section aria-labelledby="peace-title" className={pad}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
          <SectionHeading id="peace-title" title="Peace of mind" italic="for parents" italicClassName={terra} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {peace.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[24px] bg-[#F1EADF] p-7">
                <Icon aria-hidden size={28} strokeWidth={1.4} className={terra} />
                <p className="mt-4 font-serif text-[26px] text-ink">{title}</p>
                <p className="mt-2 text-[16px] font-light leading-[1.7] text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. CAMPS WHERE FAMILIES FEEL AT HOME */}
      <section aria-labelledby="camps-title" className={`bg-[#F1EADF] ${pad}`}>
        <div className={inner}>
          <SectionHeading id="camps-title" title="Camps where families" italic="feel at home" italicClassName={terra} className="mb-10" />
          <ul className="grid gap-6 md:grid-cols-3">
            {camps.map((c) => (
              <li key={c.slug} className="overflow-hidden rounded-[24px] bg-white">
                <Link href={`/lodges/${c.slug}`} className="group block">
                  <span className="relative block h-[230px] overflow-hidden"><Image src={c.image} alt={c.alt} fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
                  <span className="block p-6">
                    <span className="block text-[13px] uppercase tracking-[0.14em] text-stone">{c.area}</span>
                    <span className="mt-1.5 block font-serif text-[27px] leading-tight text-ink group-hover:underline group-hover:underline-offset-4">{c.name}</span>
                    <span className="mt-2 block text-[15px] font-light leading-[1.6] text-body">{c.text}</span>
                    {c.tags.length > 0 && (
                      <span className="mt-4 flex flex-wrap gap-2">
                        {c.tags.map((t) => <span key={t} className={`rounded-[40px] bg-[#F1EADF] px-3 py-1 text-[13px] text-gold-dark`}>{t}</span>)}
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 8. FAMILY JOURNEYS */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={pad}>
          <div className={inner}>
            <JourneyCarousel arrows="soft-circle" heading={<SectionHeading id="journeys-title" title="Family" italic="journeys" italicClassName={terra} />} items={journeys} footer={<Link href="/tours" className={btnLine}>All journeys</Link>} />
          </div>
        </section>
      )}

      {/* 9. PARENT REVIEW (hidden until real) + QUESTIONS PARENTS ASK */}
      <section aria-labelledby="faq-title" className={`bg-[#F1EADF] ${pad}`}>
        <div className={`${inner} grid gap-10 ${review ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16" : ""}`}>
          {review && (
            <figure className="h-fit rounded-[24px] bg-white p-8">
              <blockquote className="font-serif text-[26px] italic leading-[1.4] text-ink">“{review.quote}”</blockquote>
              <figcaption className={`mt-5 text-[14px] text-gold-dark`}>{review.name} · {review.trip}</figcaption>
            </figure>
          )}
          <div>
            <SectionHeading id="faq-title" title="Questions" italic="parents ask" italicClassName={terra} className="mb-10" />
            <dl className="grid gap-4 md:grid-cols-2">
              {faqs.map(([q, a]) => (
                <div key={q} className="rounded-[24px] bg-white p-7">
                  <dt className="font-serif text-[24px] leading-snug text-ink">{q}</dt>
                  <dd className="mt-3 text-[16px] font-light leading-[1.75] text-body">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* 10. CLOSING (plain linen, no photo) */}
      <ClosingCTA
        heading={["The trip they will tell", "their children about"]}
        line="Tell us who is coming and when. We reply within one working day with ideas for your family."
        italicClassName={terra}
        textClassName="text-body"
        othersClassName="border-[#E6DCCD] text-ink"
        others={otherStyles(SLUG)}
        primary={{ label: "Plan a family safari", href: contactHref(SLUG), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: btnLine }}
      />
    </div>
  );
}
