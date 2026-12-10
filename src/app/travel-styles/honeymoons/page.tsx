// Honeymoon safaris: romantic, slow, intimate. Linen page, ink text with gold details (espresso only on the main buttons), square photos.
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import { getLodge, lodgeImg } from "@/content/lodges";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleTours, styleWhatsApp, themeVars, toCard } from "@/content/style-pages";

export const metadata = styleMetadata("honeymoons");

const SLUG = "honeymoons" as const;
const theme = themeVars({ accent: "#2B2620", accentSoft: "#F1EADF", surface: "#FAF7F2", radius: "0px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[80px] lg:py-[120px]";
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

// TO CHECK: an example shape for a 12-day honeymoon, to be reviewed by the Safara team.
const chapters = [
  { days: "Days 1–2", title: "Arrive slowly", line: "Land, rest, and let the journey begin.", text: "Two quiet nights near Arusha after your flight: a garden lodge, a long lunch and no early alarm. Your guide meets you at the airport, and the safari starts when you are ready.", places: [{ name: "Arusha", href: "" }], image: A("Legendary-Lodge-Arusha-Sunrise.jpg"), alt: "Lodge cottages among flowering trees at sunrise near Arusha" },
  { days: "Days 3–8", title: "Into the wild", line: "Crater rims, open plains and camps made for two.", text: "Your own guide and vehicle through Tarangire, the Ngorongoro Crater and the Serengeti, with game drives at your pace, a balloon flight at sunrise and dinners under the stars.", places: [{ name: "Tarangire", href: "/destinations/tarangire" }, { name: "Ngorongoro Crater", href: "/destinations/ngorongoro" }, { name: "Serengeti", href: "/destinations/serengeti" }], image: A("wildluxsunset.jpg"), alt: "Tents scattered across golden plains at sunset" },
  { days: "Days 9–12", title: "Barefoot on the coast", line: "From the plains to the Indian Ocean.", text: "A short flight to Zanzibar for Stone Town, white beaches and a dhow at sunset, with nothing else to do but rest.", places: [{ name: "Zanzibar", href: "/destinations/zanzibar" }], image: img("1621583628955-42fbc37bf424", 1200), alt: "Boats on turquoise water off a white beach on Zanzibar" },
];

const touches = ["Private vehicle and guide", "A bush dinner for two", "Sunrise balloon flight", "Champagne sundowner", "Spa time on the coast", "Light-aircraft hops"];

const seasons = [
  { months: "June – October", name: "Dry and golden", text: "Dry, sunny days and easy game viewing, with warm, settled weather on the coast." },
  { months: "January – February", name: "Green and new life", text: "Green plains and the calving season in the southern Serengeti, then hot, clear days on Zanzibar." },
  { months: "April – May", name: "Quiet season", text: "The long rains. Some camps close, but those that stay open are quiet and prices are lower." },
];

const faqs = [
  ["Can we combine a safari and the beach?", "Yes, and most couples do. A short flight links the parks with Zanzibar, so you can end with a few slow days by the sea."],
  ["How long should our honeymoon be?", "We suggest 10 to 14 days: about a week on safari, then four or five nights on the coast. Shorter trips work too; tell us your dates."],
  ["Will it be private?", "Yes. Every Safara safari is private, with your own guide and vehicle, so the days move at your pace."],
  ["Can you plan a surprise?", "Yes. Tell us when you enquire, and we will arrange it quietly with the camp."],
];

export default function HoneymoonPage() {
  const journeys = styleTours(SLUG).map(toCard);
  const review = STYLE_REVIEWS[SLUG];

  // Honeymoon camps: from the lodge data; the "honeymoon touch" and the Zanzibar hotel are still to be written.
  const camps = [
    ...["andbeyond-ngorongoro-crater-lodge", "four-seasons-safari-lodge-serengeti", "gibbs-farm"].map((s) => {
      const l = getLodge(s)!;
      return { id: l.slug, name: l.name, area: l.area, why: l.body[0], href: `/lodges/${l.slug}`, image: s.startsWith("four-seasons") ? A("four season..jpg") : lodgeImg(l.image, 1200), alt: s.startsWith("four-seasons") ? "A suite opening onto a deck above the Serengeti" : l.name };
    }),
    { id: "zanzibar", name: "[PLACEHOLDER: Zanzibar hotel]", area: "Zanzibar", why: "[PLACEHOLDER] Why couples love it, written by the Safara team.", href: "", image: A("meliazanzaibar4.jpg"), alt: "A canopy bed in a bright room with a garden view" },
  ];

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

      {/* 2. PROMISE */}
      <section aria-label="Our promise" className={`${pad} text-center`}>
        <div className="mx-auto max-w-[860px]">
          <p className="script text-[52px] leading-none text-gold">Just the two of you</p>
          <p className="mt-8 font-serif text-[30px] leading-[1.3] text-ink md:text-[40px]">A Tanzania honeymoon pairs the drama of safari with the calm of the Indian Ocean.</p>
          <p className="mx-auto mt-6 max-w-[620px] text-[17px] font-light leading-[1.8] text-body">Romantic tented camps, balloon flights and dinners under the stars, then quiet beaches and dhow cruises at sunset. We know the rooms with the best views.</p>
        </div>
      </section>

      {/* 3. MOMENTS FOR TWO (3-column collage, middle column 80px lower) */}
      <section aria-labelledby="moments-title" className={`${pad} pt-0 lg:pt-0`}>
        <div className={inner}>
          <SectionHeading id="moments-title" title="Moments" italic="for two" center className="mb-12 lg:mb-16" />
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
      <section aria-labelledby="shape-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <SectionHeading id="shape-title" title="The shape of" italic="your honeymoon" className="mb-10 lg:mb-14" />
          <InteractiveShowcase
            label="Chapters of a honeymoon"
            listClassName="grid gap-3 sm:grid-cols-3 sm:gap-8"
            buttonClassName="border-t-2 border-line pt-4 text-left text-stone transition-colors duration-200 hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
            panelClassName="mt-10"
            items={chapters.map((c) => ({
              id: c.title,
              button: (
                <>
                  <span className="block text-[12px] uppercase tracking-[0.16em] text-gold-dark">{c.days}</span>
                  <span className="mt-1 block font-serif text-[26px] italic md:text-[30px]">{c.title}</span>
                </>
              ),
              panel: (
                <div className="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center md:gap-14">
                  <div className="relative h-[280px] overflow-hidden md:h-[440px]"><Image src={c.image} alt={c.alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover" /></div>
                  <div>
                    <p className="font-serif text-[28px] italic leading-snug text-ink md:text-[32px]">{c.line}</p>
                    <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{c.text}</p>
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

      {/* 5. HONEYMOON CAMPS WE LOVE */}
      <section aria-labelledby="camps-title" className={pad}>
        <div className={inner}>
          <InteractiveShowcase
            label="Honeymoon camps"
            layout="list-bottom"
            header={<SectionHeading id="camps-title" title="Honeymoon camps" italic="we love" />}
            counter
            arrows
            counterClassName="font-serif text-[22px] text-ink"
            arrowClassName="grid size-[50px] place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink"
            panelClassName="bg-sand"
            listClassName="no-scrollbar mt-6 flex gap-3 overflow-x-auto"
            buttonClassName="flex min-w-[220px] flex-1 items-center gap-3 border border-line p-2 pr-4 text-left text-[15px] text-stone transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:text-ink"
            items={camps.map((l) => ({
              id: l.id,
              label: l.name,
              button: (
                <>
                  <span className="relative size-14 shrink-0 overflow-hidden"><Image src={l.image} alt="" fill sizes="56px" className="object-cover" /></span>
                  <span className="leading-snug">{l.name}</span>
                </>
              ),
              panel: (
                <div className="grid md:grid-cols-2">
                  <div className="relative h-[280px] md:h-[480px]"><Image src={l.image} alt={l.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" /></div>
                  <div className="flex flex-col justify-center p-8 md:p-14">
                    <p className="text-[13px] uppercase tracking-[0.14em] text-gold-dark">{l.area}</p>
                    <h3 className="mt-2 font-serif text-[34px] font-medium leading-tight text-ink md:text-[40px]">{l.name}</h3>
                    <p className="mt-5 text-[13px] uppercase tracking-[0.14em] text-stone">Why couples love it</p>
                    <p className="mt-2 text-[17px] font-light leading-[1.8] text-body">{l.why}</p>
                    <p className="mt-5 border-l-2 border-gold pl-4 font-serif text-[20px] italic text-ink">[PLACEHOLDER: the honeymoon touch]</p>
                    {l.href && <Link href={l.href} className="text-link mt-6 self-start">About the lodge</Link>}
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 6. LITTLE TOUCHES WE CAN ARRANGE (olive band) */}
      <section aria-labelledby="touches-title" className={`bg-olive ${pad}`}>
        <div className={`${inner} grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20`}>
          <SectionHeading id="touches-title" title="Little touches" italic="we can arrange" light />
          <ul className="grid gap-x-12 border-t border-linen/30 sm:grid-cols-2">
            {touches.map((t) => <li key={t} className="border-b border-linen/30 py-5 font-serif text-[24px] text-linen">{t}</li>)}
          </ul>
        </div>
      </section>

      {/* 7. HONEYMOON JOURNEYS */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={pad}>
          <div className={inner}>
            <JourneyCarousel arrows="outline-circle" heading={<SectionHeading id="journeys-title" title="Honeymoon" italic="journeys" />} items={journeys} footer={<Link href="/tours" className="btn-secondary">All journeys</Link>} />
          </div>
        </section>
      )}

      {/* 8. WHEN TO GO */}
      <section aria-labelledby="when-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <SectionHeading id="when-title" title="When" italic="to go" className="mb-12" />
          <ul className="grid gap-10 md:grid-cols-3 md:gap-12">
            {seasons.map((s) => (
              <li key={s.name} className="border-t border-gold pt-6">
                <p className="text-[13px] uppercase tracking-[0.14em] text-gold-dark">{s.months}</p>
                <p className="mt-2 font-serif text-[30px] italic text-ink">{s.name}</p>
                <p className="mt-3 text-[16px] font-light leading-[1.75] text-body">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. COUPLE REVIEW (hidden until a real one exists) */}
      {review && (
        <section aria-label="A couple's review" className={`${pad} text-center`}>
          <blockquote className="mx-auto max-w-[820px] font-serif text-[32px] italic leading-[1.35] text-ink">“{review.quote}”</blockquote>
          <p className="mt-6 text-[14px] uppercase tracking-[0.14em] text-gold-dark">{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 10. QUESTIONS COUPLES ASK */}
      <section aria-labelledby="faq-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="faq-title" title="Questions" italic="couples ask" className="mb-12" />
          <dl className="grid gap-x-16 gap-y-10 md:grid-cols-2">
            {faqs.map(([q, a]) => (
              <div key={q} className="border-t border-line pt-6">
                <dt className="font-serif text-[26px] leading-snug text-ink">{q}</dt>
                <dd className="mt-3 text-[16px] font-light leading-[1.8] text-body">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 11. OTHER WAYS TO TRAVEL, then the closing call to action */}
      <nav aria-labelledby="other-title" className="bg-linen px-[6%] pb-[80px] lg:pb-[110px]">
        <div className={inner}>
          <p id="other-title" className="mb-6 text-[13px] uppercase tracking-[0.14em] text-gold-dark">Other ways to travel</p>
          <ul className="no-scrollbar -mx-[6vw] flex gap-4 overflow-x-auto px-[6vw] lg:mx-0 lg:grid lg:grid-cols-5 lg:px-0">
            {otherStyles(SLUG).map((o) => (
              <li key={o.href} className="w-[220px] shrink-0 lg:w-auto">
                <Link href={o.href} className="group block">
                  <span className="relative block h-[160px] overflow-hidden"><Image src={o.image} alt="" fill sizes="(min-width:1024px) 18vw, 220px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none" /></span>
                  <span className="mt-3 block font-serif text-[22px] text-ink group-hover:underline group-hover:underline-offset-4">{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ClosingCTA
        heading={["Begin your story", "together"]}
        line="Tell us your dates and the kind of honeymoon you dream of. We reply within one working day."
        image={img("1787250230779-562abca4ddf5", 2400)}
        textClassName="text-white/90"
        primary={{ label: "Plan our honeymoon", href: contactHref(SLUG), className: "btn-light" }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(SLUG), className: "btn border border-linen text-linen hover:bg-linen hover:text-ink" }}
      />
    </div>
  );
}
