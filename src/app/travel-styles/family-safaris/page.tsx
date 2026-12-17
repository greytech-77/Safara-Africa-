// Family safaris: warm, playful, reassuring. Homepage colours (ink, gold on warm white; espresso only on the main buttons), rounded photos and cards, pill buttons.
import TripsBand from "@/components/TripsBand";
import { tripsForStyle } from "@/content/trip-cards";
import Image from "next/image";
import { Car, Clock, Tent, UtensilsCrossed } from "lucide-react";
import SectionHeading from "@/components/home/SectionHeading";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { contactHref, STYLE_REVIEWS, styleMetadata, styleWhatsApp, themeVars } from "@/content/style-pages";

export const metadata = styleMetadata("family-safaris");

const SLUG = "family-safaris" as const;
const TINT = "#F3F2F0";
const theme = themeVars({ accent: "#2B2620", accentSoft: TINT, surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";
const terra = "text-gold-dark"; // small accents
const A = (f: string) => `/images/${f}`;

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

export default function FamilyPage() {
  const review = STYLE_REVIEWS[SLUG];

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={"/images/hero/family-game-drive-topi.jpg"}
        alt="Travellers in an open safari vehicle watching topi antelope run through golden grass"
        position="object-[65%_center]"
        title="Family"
        italic="safaris"
        line="Private guides and vehicles that move at your family’s pace."
        primary={{ label: "Plan a family safari", href: contactHref(SLUG) }}
        secondary={{ label: "See family journeys", href: "#journeys" }}
      />

      {/* INTRODUCTION (shared StyleIntro) */}
      <StyleIntro
        script="Together in the wild"
        line="A family safari goes at the pace of its youngest traveller, with something for every age."
        text="Your own guide and vehicle, family tents and shorter drives, with time to rest in between. Tell us who is coming and how old they are."
      />

      {/* TRIPS, straight after the introduction */}
      <TripsBand center title="Family trips" italic="and prices" cards={tripsForStyle(SLUG)} tone="linen" />

      {/* 4. A DAY ON A FAMILY SAFARI (timeline) */}
      <section aria-labelledby="day-title" className={pad}>
        <div className={`${inner} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <SectionHeading id="day-title" title="A day on a" italic="family safari" italicClassName={terra} />
            <p className="mt-6 max-w-[520px] text-[17px] leading-[1.8] text-body">Early starts when the animals are busy, long breaks in the heat of the day, and back in camp in time for dinner. An example day; your guide shapes it around your family.</p>
            <div className="relative mt-8 h-[280px] overflow-hidden rounded-[2px] md:h-[360px]">
              <Image src={A("journal/how-many-days-serengeti-safari.jpg")} alt="Tents among acacia trees, with a zebra on the path" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ol className="relative self-center border-l-2 border-[#E7E4DF] pl-9">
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
          <SectionHeading id="adv-title" title="Little adventures," italic="big memories" light center italicClassName="text-[#FDFCFA]" />
          <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {adventures.map((a) => (
              <li key={a.title} className="flex flex-col items-center">
                <span className="relative block size-[140px] overflow-hidden rounded-full ring-4 ring-[#F3F2F0]/25 md:size-[170px]"><Image src={a.image} alt={a.alt} fill sizes="170px" className="object-cover" /></span>
                <span className="mt-5 font-serif text-[24px] text-linen">{a.title}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-linen/85">Age limits for some activities vary by camp. We check them for you.</p>
        </div>
      </section>

      {/* 6. PEACE OF MIND FOR PARENTS */}
      <section aria-labelledby="peace-title" className={pad}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
          <SectionHeading id="peace-title" title="Peace of mind" italic="for parents" italicClassName={terra} />
          <ul className="grid gap-4 sm:grid-cols-2">
            {peace.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-[2px] border border-line bg-white p-7">
                <Icon aria-hidden size={28} strokeWidth={1.4} className={terra} />
                <p className="mt-4 font-serif text-[26px] text-ink">{title}</p>
                <p className="mt-2 text-[16px] leading-[1.7] text-body">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. PARENT REVIEW (hidden until a real one exists) */}
      {review && (
        <section aria-label="A parent's review" className={`border-t border-line ${pad} text-center`}>
          <blockquote className="mx-auto max-w-[820px] font-serif text-[32px] italic leading-[1.35] text-ink">“{review.quote}”</blockquote>
          <p className="mt-6 text-[14px] uppercase tracking-[0.14em] text-gold-dark">{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 8. CLOSING (plain linen, no photo) */}
      <ClosingCTA
        heading={["The trip they will tell", "their children about"]}
        line="Tell us who is coming and when. We reply within one working day with ideas for your family."
        className="border-t border-line"
        italicClassName={terra}
        textClassName="text-body"
        primary={{ label: "Plan a family safari", href: contactHref(SLUG), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: btnLine }}
      />
    </div>
  );
}
