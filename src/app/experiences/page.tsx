// /experiences: every live experience (src/content/experiences.ts; drafts left out), one per row: a large photo on
// one side, its name, line and link on the other, swapping sides each row (on phones the photo sits on top).
// The top and the closing use the travel-style page design (StyleHero, StyleIntro, ClosingCTA).
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import ClosingCTA from "@/components/style/ClosingCTA";
import StyleHero from "@/components/style/StyleHero";
import StyleIntro from "@/components/style/StyleIntro";
import { EXPERIENCE_CARDS } from "@/content/experiences";
import { themeVars } from "@/content/style-pages";
import { waLink } from "@/lib/whatsapp";

const theme = themeVars({ accent: "#2B2620", accentSoft: "#F3F2F0", surface: "#FDFCFA", radius: "2px", buttonRadius: "2px", label: "#8A6532" });
const btnFill = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-[#5C3F26] px-[30px] text-[15px] text-white transition-colors hover:bg-espresso-dark";
const btnLine = "inline-flex min-h-[50px] items-center justify-center rounded-[2px] border border-line-strong px-[30px] text-[15px] text-ink transition-colors hover:border-ink";

export const metadata: Metadata = {
  title: "Safari experiences in East Africa",
  description: "Game drives, hot-air balloon flights, bush dinners, gorilla treks, the Great Migration, honeymoons and the islands of Zanzibar: find the trips that include each one.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <div data-style-page="experiences" style={theme} className="bg-linen">
      <StyleHero
        image="/images/hero/balloon-over-serengeti.jpg"
        alt="A yellow and grey hot-air balloon floating low over the Serengeti plains"
        position="object-[center_40%]"
        title="Safari"
        italic="experiences"
        line="Choose what you would most like to do, and see the trips that include it."
        primary={{ label: "Plan your journey", href: "/contact" }}
        secondary={{ label: "See the experiences", href: "#experiences" }}
      />

      <StyleIntro
        script="Your days, your way"
        line="A safari is more than the animals you see."
        text="It is a balloon at sunrise, a sundowner on a granite kopje, an hour with a gorilla family or a few slow days by the sea. Each one below opens the trips that include it."
      />

      <section id="experiences" aria-label="Experiences" className="scroll-mt-[90px] px-[6%] py-[48px] lg:py-[72px]">
        <ul className="mx-auto w-full max-w-[1240px] space-y-14 lg:space-y-20">
          {EXPERIENCE_CARDS.map((e, i) => (
            <li key={e.key}>
              <Link href={e.href} className="group grid items-center gap-6 md:grid-cols-2 md:gap-12 lg:gap-20">
                <span className={`relative block aspect-[4/3] isolate overflow-hidden rounded-2xl bg-tint ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={e.image} alt={e.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                </span>
                <span className="block">
                  <span className="block text-[13px] font-medium tracking-[0.14em] text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
                  <span className="mt-3 block font-serif text-[34px] font-medium leading-[1.1] text-ink md:text-[42px]">{e.name}</span>
                  <span className="mt-4 block max-w-[460px] text-[17px] leading-[1.7] text-body">{e.line}</span>
                  <span className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-gold-light underline-offset-[6px] transition-colors group-hover:decoration-ink">
                    See the trips <Arrow className="text-gold transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCTA
        className="border-t border-line"
        heading={["Not sure", "where to start?"]}
        italicClassName="text-gold-dark"
        line="Tell us what you would love to do, and we will build the trip around it. We reply within one working day."
        textClassName="text-body"
        primary={{ label: "Plan your journey", href: "/contact", className: btnFill }}
        whatsapp={{ label: "WhatsApp us", href: waLink("Hello Safara Africa, I’d like help choosing experiences for my safari."), className: btnLine }}
      />
    </div>
  );
}
