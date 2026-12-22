// The template for the shorter travel-style pages (classic safari, safari & Zanzibar, gorillas & primates).
// Same building blocks as the other style pages: StyleHero, StyleIntro, the trip cards (TripsBand), three short
// points, then the enquiry call to action (ClosingCTA). Words and photos come from the page; the style’s name,
// pitch and points come from src/content/styles.ts.
import TripsBand from "@/components/TripsBand";
import SectionHeading from "@/components/home/SectionHeading";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { STYLE_COMFORT, tripsForStyle } from "@/content/trip-cards";
import { contactHref, styleWhatsApp, themeVars, type StyleSlug } from "@/content/style-pages";
import { getStyle, styleImage } from "@/content/styles";

const theme = themeVars({ accent: "#2B2620", accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const pad = "px-[6%] py-[48px] lg:py-[64px]";
const gold = "text-gold-dark";
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";

export default function SimpleStylePage({
  slug,
  hero,
  intro,
  trips,
  points,
  closing,
  cta,
}: {
  slug: StyleSlug;
  hero: { title: string; italic: string; alt: string; image?: string; position?: string };
  intro: { script: string; line: string; text: string };
  trips: { title: string; italic?: string };
  points: { title: string; italic: string };
  closing: { heading: [string, string]; line: string };
  cta: string; // the label of the main enquiry button
}) {
  const style = getStyle(slug)!;
  return (
    <div data-style-page={slug} style={theme} className="bg-linen">
      <StyleHero
        image={hero.image ?? styleImage(style)}
        alt={hero.alt}
        title={hero.title}
        italic={hero.italic}
        line={style.short}
        position={hero.position}
        primary={{ label: cta, href: contactHref(slug) }}
        secondary={{ label: "See the trips", href: "#journeys" }}
      />

      <StyleIntro {...intro} />

      <TripsBand center title={trips.title} italic={trips.italic ?? "and prices"} cards={tripsForStyle(slug)} comfort={STYLE_COMFORT[slug]} tone="linen" />

      {style.points && style.points.length > 0 && (
        <section aria-labelledby="points-title" className={`border-y border-line ${pad}`}>
          <div className="mx-auto w-full max-w-[1240px]">
            <SectionHeading id="points-title" title={points.title} italic={points.italic} center italicClassName={gold} className="mb-10" />
            <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
              {style.points.map(([title, text]) => (
                <li key={title} className="text-center">
                  <span className="block font-serif text-[26px] leading-tight text-ink">{title}</span>
                  <span className="mx-auto mt-2 block max-w-[340px] text-[16px] leading-[1.7] text-body">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ClosingCTA
        heading={closing.heading}
        italicClassName={gold}
        line={closing.line}
        textClassName="text-body"
        primary={{ label: cta, href: contactHref(slug), className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: styleWhatsApp(slug), className: btnLine }}
      />
    </div>
  );
}
