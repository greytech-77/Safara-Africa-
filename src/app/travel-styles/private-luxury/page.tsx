// Luxury Safaris: every safari with a luxury level, listed from the data. The same light layout as the other travel-style pages (warm white, ink, espresso buttons).
import TripsBand from "@/components/TripsBand";
import { STYLE_COMFORT, tripsForStyle } from "@/content/trip-cards";
import Image from "next/image";
import SectionHeading from "@/components/home/SectionHeading";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import ClosingCTA from "@/components/style/ClosingCTA";
import { img } from "@/content/site";
import { contactHref, STYLE_REVIEWS, styleMetadata, styleWhatsApp, themeVars } from "@/content/style-pages";

export const metadata = styleMetadata("private-luxury");

const SLUG = "private-luxury" as const;
const theme = themeVars({ accent: "#2B2620", accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const A = (f: string) => `/images/${f}`;

const world = [
  { title: "Your own guide and vehicle", text: "One guide for the whole safari, who gets to know how you like to travel, and a vehicle that is yours alone: every drive starts and ends when you choose.", image: img("1709402606682-400133d92ab2", 1400), alt: "A safari vehicle stopped beside a lion at sunset" },
  { title: "The finest camps", text: "Small, high-end camps placed where the wildlife is in the month you travel, chosen for their location and their privacy.", image: A("accomodations/four season..jpg"), alt: "A suite with curtains drawn back to a private deck above the plains" },
  { title: "By air, not by road", text: "Fly between parks by light aircraft, and spend your days on game drives rather than on the road.", image: A("accomodations/Arial-View-of-Mount.jpg"), alt: "Mount Kilimanjaro seen from an aircraft window" },
  { title: "One person, always", text: "The same consultant plans your journey, from the first conversation to your flight home.", image: img("1779218449605-792bf0bef5e0", 1400), alt: "An open-sided lodge lounge with armchairs under a thatched roof" },
];

export default function PrivateLuxuryPage() {
  const review = STYLE_REVIEWS[SLUG];

  return (
    <div data-style-page={SLUG} style={theme} className="bg-linen">
      {/* 1. HERO */}
      <StyleHero
        image={"/images/hero/elephants-sunset-silhouette.jpg"}
        alt="Two elephants and a calf silhouetted against an orange sunset sky"
        position="object-[center_55%]"
        title="Luxury"
        italic="safaris"
        line="The finest camps and lodges in the best places, at every stop."
        primary={{ label: "Plan a luxury safari", href: contactHref(SLUG) }}
        secondary={{ label: "See luxury journeys", href: "#journeys" }}
      />

      {/* INTRODUCTION (shared StyleIntro) */}
      <StyleIntro
        script="Space, silence and time"
        line="True luxury in the wild is a journey shaped around you, every single day."
        text="Every safari here has a luxury level. Each card shows the luxury price, or “on request”, and opens the trip with Luxury selected. Tell us how you like to travel."
      />

      {/* TRIPS, straight after the introduction */}
      <TripsBand center title="Luxury trips" italic="to start from" cards={tripsForStyle(SLUG)} comfort={STYLE_COMFORT[SLUG]} tone="linen" />

      {/* 3. EVERYTHING, ONLY FOR YOU (alternating rows) */}
      <section aria-labelledby="world-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="world-title" title="Everything," italic="only for you" center className="mb-8 lg:mb-10" />
          <ul className="space-y-10 lg:space-y-12">
            {world.map((w, i) => (
              <li key={w.title} className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-16">
                <div className={`relative h-[280px] overflow-hidden rounded-[2px] md:h-[400px] ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image src={w.image} alt={w.alt} fill sizes="(min-width:1024px) 600px, 88vw" className="object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-[30px] font-medium leading-tight text-ink md:text-[36px]">{w.title}</h3>
                  <p className="mt-4 max-w-[480px] text-[17px] leading-[1.8] text-body">{w.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. REVIEW (hidden until a real one exists) */}
      {review && (
        <section aria-label="A guest’s review" className={`${pad} text-center`}>
          <blockquote className="mx-auto max-w-[820px] font-serif text-[32px] italic leading-[1.35] text-ink">“{review.quote}”</blockquote>
          <p className="mt-6 text-[14px] uppercase tracking-[0.14em] text-gold-dark">{review.name} · {review.trip}</p>
        </section>
      )}

      {/* 6. CLOSING */}
      <ClosingCTA
        heading={["Let us design", "your private Africa"]}
        line="A conversation with one of our consultants, then a journey drawn up for you alone."
        className="border-t border-line"
        primary={{ label: "Request a consultation", href: contactHref(SLUG), className: "btn-primary" }}
        whatsapp={{ label: "WhatsApp", href: styleWhatsApp(SLUG), className: "btn-secondary" }}
      />
    </div>
  );
}
