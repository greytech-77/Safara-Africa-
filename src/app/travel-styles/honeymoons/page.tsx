// Honeymoon safaris: romantic, slow, intimate. Linen page, ink text with gold details (espresso only on the main buttons), square photos.
import TripsBand from "@/components/TripsBand";
import { tripsForStyle } from "@/content/trip-cards";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { img } from "@/content/site";
import { contactHref, STYLE_REVIEWS, styleMetadata, styleWhatsApp, themeVars } from "@/content/style-pages";

export const metadata = styleMetadata("honeymoons");

const SLUG = "honeymoons" as const;
const theme = themeVars({ accent: "#2B2620", accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const A = (f: string) => `/images/accomodations/${f}`;

const moments = [
  [
    { title: "Dinner under the stars", image: A("treetops.jpg"), alt: "A table set beside a campfire in the bush at dusk", h: "md:h-[460px]" },
    { title: "A bath with a view", image: A("meliazanzaibar1bathroom.jpg"), alt: "A bath scattered with flower petals", h: "md:h-[280px]" },
  ],
  [
    { title: "Sunrise from a balloon", image: img("1707410436272-1bcc71ecafb3", 900), alt: "Hot-air balloons drifting over a river at sunrise", h: "md:h-[300px]" },
    { title: "A sundowner of your own", image: A("wildluxserengeti.jpg"), alt: "A glowing sunset sky over a tented camp", h: "md:h-[420px]" },
  ],
  [
    { title: "Sunset sail on a dhow", image: A("meliazanzaibarcusine1.jpg"), alt: "A wooden jetty with thatched shelters over the sea", h: "md:h-[360px]" },
    { title: "Slow mornings by the sea", image: A("kilindi zanzibar.jpg"), alt: "A canopy bed looking out through an arch to the sea", h: "md:h-[380px]" },
  ],
];

// An example shape for a 12-day honeymoon.
const chapters = [
  { days: "Days 1-2", title: "Arrive slowly", line: "Land, rest, and let the journey begin.", text: "Two quiet nights near Arusha after your flight: a garden lodge, a long lunch and no early alarm. Your guide meets you at the airport, and the safari starts when you are ready.", places: [{ name: "Arusha", href: "" }], image: A("Legendary-Lodge-Arusha-Sunrise.jpg"), alt: "Lodge cottages among flowering trees at sunrise near Arusha" },
  { days: "Days 3-8", title: "Into the wild", line: "Crater rims, open plains and camps made for two.", text: "Your own guide and vehicle through Tarangire, the Ngorongoro Crater and the Serengeti, with game drives at your pace, a balloon flight at sunrise and dinners under the stars.", places: [{ name: "Tarangire", href: "/destinations/tarangire" }, { name: "Ngorongoro Crater", href: "/destinations/ngorongoro" }, { name: "Serengeti", href: "/destinations/serengeti" }], image: A("wildluxsunset.jpg"), alt: "Tents scattered across golden plains at sunset" },
  { days: "Days 9-12", title: "Barefoot on the coast", line: "From the plains to the Indian Ocean.", text: "A short flight to Zanzibar for Stone Town, white beaches and a dhow at sunset, with nothing else to do but rest.", places: [{ name: "Zanzibar", href: "/destinations/zanzibar" }], image: img("1621583628955-42fbc37bf424", 1200), alt: "Boats on turquoise water off a white beach on Zanzibar" },
];

export default function HoneymoonPage() {
  const review = STYLE_REVIEWS[SLUG];

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO (shared StyleHero: centred, low, two-line title) */}
      <StyleHero
        image={A("four season night.jpg")}
        alt="A candlelit table and lanterns beside a pool at sunset"
        title="Honeymoon"
        italic="safaris"
        line="Sundowners in the Serengeti, then barefoot days on Zanzibar."
        primary={{ label: "Plan our honeymoon", href: contactHref(SLUG) }}
        secondary={{ label: "See honeymoon journeys", href: "#journeys" }}
      />

      {/* INTRODUCTION (shared StyleIntro) */}
      <StyleIntro
        script="Just the two of you"
        line="A Tanzania honeymoon pairs the drama of safari with the calm of the Indian Ocean."
        text="Romantic tented camps, balloon flights and dinners under the stars, then quiet beaches and dhow cruises at sunset. Tell us what would make it yours."
      />

      {/* TRIPS, straight after the introduction */}
      <TripsBand center title="Honeymoon trips" italic="and prices" cards={tripsForStyle(SLUG)} tone="linen" />

      {/* 3. MOMENTS FOR TWO (3-column collage, middle column 80px lower) */}
      <section aria-labelledby="moments-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="moments-title" title="Moments" italic="for two" center className="mb-8 lg:mb-10" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-7">
            {moments.map((col, c) => (
              <div key={c} className={`contents md:flex md:flex-col md:gap-10 ${c === 1 ? "md:pt-20" : ""}`}>
                {col.map((m) => (
                  <figure key={m.title}>
                    <div className={`relative h-[220px] overflow-hidden ${m.h}`}>
                      <Image src={m.image} alt={m.alt} fill sizes="(min-width:768px) 30vw, 50vw" className="object-cover" />
                    </div>
                    <figcaption className="mt-3 font-serif text-[20px] italic text-ink md:text-[24px]">{m.title}</figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. THE SHAPE OF YOUR HONEYMOON */}
      <section aria-labelledby="shape-title" className={`border-y border-line bg-linen ${pad}`}>
        <div className={inner}>
          <SectionHeading id="shape-title" title="The shape of" italic="your honeymoon" className="mb-8 lg:mb-10" />
          <InteractiveShowcase
            label="Chapters of a honeymoon"
            autoplay={4000}
            smooth
            pauseButton={false}
            listClassName="grid gap-3 sm:grid-cols-3 sm:gap-8"
            buttonClassName="border-t-2 border-line pt-4 text-left text-stone transition-colors duration-500 ease-in-out hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            panelClassName="mt-10"
            items={chapters.map((c) => ({
              id: c.title,
              button: (
                <>
                  <span className="block text-[13px] uppercase tracking-[0.16em] text-gold-dark">{c.days}</span>
                  <span className="mt-1 block font-serif text-[26px] italic md:text-[30px]">{c.title}</span>
                </>
              ),
              panel: (
                <div className="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-14">
                  <div className="relative h-[280px] overflow-hidden md:h-[440px]"><Image src={c.image} alt={c.alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" /></div>
                  <div>
                    <p className="font-serif text-[28px] italic leading-snug text-ink md:text-[32px]">{c.line}</p>
                    <p className="mt-4 text-[17px] leading-[1.8] text-body">{c.text}</p>
                    <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-gold-dark">Places</p>
                    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                      {c.places.map((p) => <li key={p.name} className="text-[16px] text-ink">{p.href ? <Link href={p.href} className="underline decoration-gold-light decoration-1 underline-offset-4 hover:decoration-ink">{p.name}</Link> : p.name}</li>)}
                    </ul>
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 9. COUPLE REVIEW (hidden until a real one exists) */}
      {review && (
        <section aria-label="A couple's review" className={`${pad} text-center`}>
          <blockquote className="mx-auto max-w-[820px] font-serif text-[32px] italic leading-[1.35] text-ink">“{review.quote}”</blockquote>
          <p className="mt-6 text-[14px] uppercase tracking-[0.14em] text-gold-dark">{review.name} · {review.trip}</p>
        </section>
      )}

      <ClosingCTA
        heading={["Begin your story", "together"]}
        line="Tell us your dates and the kind of honeymoon you dream of. We reply within one working day."
        italicClassName="text-gold-dark"
        textClassName="text-body"
        primary={{ label: "Plan our honeymoon", href: contactHref(SLUG), className: "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark" }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: "inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink" }}
      />
    </div>
  );
}
