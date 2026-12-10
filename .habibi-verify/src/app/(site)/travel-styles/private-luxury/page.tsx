// Private luxury: dark, quiet, refined. A dark page (#17130F), champagne-gold accent, light Cormorant,
// widely spaced labels, square corners and gold outline buttons. The header and footer switch to their dark versions.
import Image from "next/image";
import Link from "next/link";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import ClosingCTA from "@/components/style/ClosingCTA";
import { getLodge, lodgeImg } from "@/content/lodges";
import { getTour, usd } from "@/content/tours";
import { img } from "@/content/site";
import { contactHref, otherStyles, STYLE_REVIEWS, styleMetadata, styleWhatsApp, themeVars } from "@/content/style-pages";

export const metadata = styleMetadata("private-luxury");

const SLUG = "private-luxury" as const;
const theme = themeVars({ accent: "#C9A46A", accentSoft: "#241E18", surface: "#17130F", radius: "0px", buttonRadius: "0px", ink: "#F3EDE4", label: "#C9A46A" });
const inner = "mx-auto w-full max-w-[1240px]";
const label = "text-[12px] uppercase tracking-[0.32em] text-[#C9A46A]";
const display = "font-serif font-light text-[#F3EDE4]";
const muted = "text-[#B8AE9F]";
const btnGold = "inline-flex min-h-[52px] items-center justify-center border border-[#C9A46A] px-8 text-[12px] uppercase tracking-[0.24em] text-[#C9A46A] transition-colors hover:bg-[#C9A46A] hover:text-[#17130F]";
const btnGoldFill = "inline-flex min-h-[52px] items-center justify-center border border-[#C9A46A] bg-[#C9A46A] px-8 text-[12px] uppercase tracking-[0.24em] text-[#17130F] transition-colors hover:bg-[#D8B984]";
const A = (f: string) => `/images/${f}`;

const ROMAN = ["I", "II", "III", "IV"];
// TO CHECK: row IV, to be confirmed by the Safara team.
const world = [
  { title: "Your own guide and vehicle", text: "One guide for the whole safari, who gets to know how you like to travel, and a vehicle that is yours alone: every drive starts and ends when you choose.", image: img("1709402606682-400133d92ab2", 1400), alt: "A safari vehicle stopped beside a lion at sunset" },
  { title: "The finest camps", text: "Small, high-end camps placed where the wildlife is in the month you travel, chosen for their location and their privacy.", image: A("accomodations/four season..jpg"), alt: "A suite with curtains drawn back to a private deck above the plains" },
  { title: "By air, not by road", text: "Fly between parks by light aircraft, and spend your days on game drives rather than on the road.", image: A("accomodations/Arial-View-of-Mount.jpg"), alt: "Mount Kilimanjaro seen from an aircraft window" },
  { title: "One person, always", text: "The same consultant in Arusha plans your journey, from the first conversation to your flight home.", image: img("1779218449605-792bf0bef5e0", 1400), alt: "An open-sided lodge lounge with armchairs under a thatched roof" },
];

const LODGES = ["andbeyond-ngorongoro-crater-lodge", "four-seasons-safari-lodge-serengeti", "angama-mara", "giraffe-manor", "one-and-only-gorillas-nest", "bisate-lodge"];

export default function PrivateLuxuryPage() {
  const review = STYLE_REVIEWS[SLUG];
  const tour = getTour("tanzania-luxury");
  const lodges = LODGES.map((s) => getLodge(s)!).map((l) => ({
    ...l,
    photo: l.slug.startsWith("four-seasons") ? A("accomodations/four season night.jpg") : lodgeImg(l.image, 1400),
    photoAlt: l.slug.startsWith("four-seasons") ? "Lanterns and a candlelit table beside the pool at dusk" : l.name,
  }));

  return (
    <div data-style-page={SLUG} style={theme} className="bg-[#17130F] text-[#F3EDE4]">
      {/* 1. HERO */}
      <section className="relative isolate flex h-[860px] max-h-[100svh] min-h-[600px] flex-col items-center justify-center overflow-hidden px-[6%] text-center">
        <Image src={img("1782070584433-1f75fbe90aca", 2400)} alt="An elephant silhouetted against an orange sunset" fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(23,19,15,0.55)_0%,rgba(23,19,15,0.35)_45%,rgba(23,19,15,0.92)_100%)]" />
        <p className="text-[12px] uppercase tracking-[0.32em] text-[#EBDDC4]">Ways to travel · Private luxury</p>
        <h1 className={`${display} mt-6 text-[clamp(64px,8vw,124px)] leading-[0.95]`}>
          <span className="block">Private</span>
          <span className="block italic text-[#C9A46A]">luxury</span>
        </h1>
        <p className="mt-6 max-w-[560px] font-serif text-[24px] font-light italic text-[#F3EDE4]/90 md:text-[28px]">Exclusive camps, your own guide and complete privacy.</p>
        <a href="#statement" className="absolute bottom-0 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 pb-6" aria-label="Scroll to the next section">
          <span aria-hidden className="h-[90px] w-px bg-[#C9A46A]" />
        </a>
      </section>

      {/* 2. STATEMENT */}
      <section id="statement" aria-label="Our approach" className="px-[6%] py-[110px] text-center lg:py-[150px]">
        <p className={`${display} mx-auto max-w-[920px] text-[32px] leading-[1.35] md:text-[44px]`}>
          True luxury in the wild is <em className="italic text-[#C9A46A]">space, silence and time</em>, and every day of the journey shaped around you.
        </p>
      </section>

      {/* 3. EVERYTHING, ONLY FOR YOU (alternating full rows) */}
      <section aria-labelledby="world-title" className="pb-[110px] lg:pb-[150px]">
        <div className="px-[6%] text-center">
          <p className={label}>Your private world</p>
          <h2 id="world-title" className={`${display} mt-5 text-[clamp(40px,4.2vw,58px)] leading-[1.05]`}>Everything, <span className="italic text-[#C9A46A]">only for you</span></h2>
        </div>
        <ol className="mt-16 space-y-px lg:mt-20">
          {world.map((w, i) => (
            <li key={w.title} className="grid bg-[#17130F] lg:grid-cols-2">
              <div className={`relative h-[360px] lg:h-[560px] ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={w.image} alt={w.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-col justify-center px-[6%] py-12 lg:px-[8%]">
                <p className="font-serif text-[40px] font-light italic leading-none text-[#C9A46A]">{ROMAN[i]}.</p>
                <h3 className={`${display} mt-5 text-[34px] leading-tight md:text-[42px]`}>{w.title}</h3>
                <p className={`mt-5 max-w-[460px] text-[17px] font-light leading-[1.85] ${muted}`}>{w.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. LODGES BEYOND COMPARE (raised background, typographic list) */}
      <section aria-labelledby="lodges-title" className="bg-[#241E18] px-[6%] py-[100px] lg:py-[140px]">
        <div className={inner}>
          <InteractiveShowcase
            label="Lodges"
            layout="split"
            header={
              <div>
                <p className={label}>Where you will stay</p>
                <h2 id="lodges-title" className={`${display} mt-5 text-[clamp(40px,4.2vw,58px)] leading-[1.05]`}>Lodges <span className="italic text-[#C9A46A]">beyond compare</span></h2>
              </div>
            }
            panelClassName="h-[360px] lg:h-[640px]"
            listClassName="flex flex-col border-t border-[#C9A46A]/25"
            buttonClassName="group border-b border-[#C9A46A]/25 py-3.5 text-left text-[#B8AE9F] transition-colors hover:text-[#F3EDE4] aria-pressed:text-[#C9A46A]"
            items={lodges.map((l) => ({
              id: l.slug,
              label: `${l.name}, ${l.area}`,
              button: (
                <>
                  <span className="block font-serif text-[24px] font-light leading-tight md:text-[28px]">{l.name}</span>
                  <span className="mt-1 block text-[11px] uppercase tracking-[0.28em] text-[#B8AE9F]">{l.area}</span>
                </>
              ),
              panel: <div className="relative h-full"><Image src={l.photo} alt={l.photoAlt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" /></div>,
              detail: (
                <div>
                  <p className={`text-[16px] font-light leading-[1.85] ${muted}`}>{l.body[0]}</p>
                  <Link href={`/lodges/${l.slug}`} className={`${btnGold} mt-7`}>Discover the lodge</Link>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 5. SIGNATURE JOURNEY (one hero journey, no carousel) */}
      {tour && tour.price > 0 && (
        <section aria-labelledby="signature-title" className="px-[6%] py-[110px] lg:py-[150px]">
          <div className={`${inner} grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
            <div>
              <p className={label}>Signature journey</p>
              <h2 id="signature-title" className={`${display} mt-5 text-[40px] leading-[1.1] md:text-[52px]`}>{tour.title}</h2>
              <p className={`mt-6 text-[17px] font-light leading-[1.85] ${muted}`}>{tour.summary}</p>
              <dl className="mt-10 grid grid-cols-3 border-y border-[#C9A46A]/25">
                {[["Days", String(tour.days)], ["Camps", String(tour.stays.length)], ["From", usd(tour.price)]].map(([k, v], i) => (
                  <div key={k} className={`py-6 ${i ? "border-l border-[#C9A46A]/25 pl-5" : ""}`}>
                    <dt className="text-[11px] uppercase tracking-[0.28em] text-[#B8AE9F]">{k}</dt>
                    <dd className="mt-2 font-serif text-[30px] font-light text-[#F3EDE4] md:text-[36px]">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className={`mt-3 text-[14px] ${muted}`}>Price per person.</p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link href={`/tours/${tour.slug}`} className={btnGold}>View the journey</Link>
                <Link href="/tours" className="text-[14px] text-[#F3EDE4] underline decoration-[#C9A46A] decoration-1 underline-offset-[6px] hover:decoration-2">All luxury journeys</Link>
              </div>
            </div>
            <div className="relative h-[420px] lg:h-[620px]">
              <Image src={A("lodges/tarangire-treetops-sunset.jpg")} alt="The sun setting over the bush below Tarangire Treetops" fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
            </div>
          </div>
        </section>
      )}

      {/* 6. REVIEW (between thin lines; hidden until real) */}
      {review && (
        <section aria-label="A guest's review" className="px-[6%] pb-[110px]">
          <figure className="mx-auto max-w-[860px] border-y border-[#C9A46A]/30 py-14 text-center">
            <blockquote className={`${display} text-[30px] italic leading-[1.4]`}>“{review.quote}”</blockquote>
            <figcaption className={`${label} mt-6`}>{review.name} · {review.trip}</figcaption>
          </figure>
        </section>
      )}

      {/* 7. CLOSING (no photo) */}
      <ClosingCTA
        eyebrow="By private consultation"
        eyebrowClassName="tracking-[0.32em] text-[#C9A46A]"
        heading={["Let us design", "your private Africa"]}
        headingColor="text-[#F3EDE4] !font-light"
        italicClassName="text-[#C9A46A] !font-light"
        line="A conversation with one of our consultants in Arusha, then a journey drawn up for you alone."
        textClassName="text-[#B8AE9F]"
        className="border-t border-[#C9A46A]/20"
        othersClassName="border-[#C9A46A]/20 text-[#B8AE9F] [&_a]:text-[#F3EDE4]"
        others={otherStyles(SLUG)}
        primary={{ label: "Request a consultation", href: contactHref(SLUG), className: btnGoldFill }}
        whatsapp={{ label: "WhatsApp", href: styleWhatsApp(SLUG), className: btnGold }}
      />
    </div>
  );
}
