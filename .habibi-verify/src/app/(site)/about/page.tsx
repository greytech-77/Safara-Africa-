import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";
import { img, site } from "@/content/site";
import team from "@/content/data/team.json";

export const metadata: Metadata = { title: "About us", description: "Safara Africa Expeditions is a destination management company in Arusha, planning private safaris across Tanzania." };

const reasons = [
  ["Based in Tanzania", "Our team lives and works in Arusha, the gateway to the northern parks, so we plan from first-hand knowledge."],
  ["Fully tailor-made", "Every itinerary is a starting point. We rebuild it around your dates, pace and interests."],
  ["Hand-picked lodges", "We know the camps and lodges personally and match them to how you like to travel."],
  ["Expert guides", "Experienced guides who know the wildlife, the landscapes and the stories behind them."],
  ["One point of contact", "A single consultant plans your trip from first enquiry to the day you fly home."],
  ["Support on the ground", "If anything changes while you travel, our Arusha office is a phone call away."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero image="1580145575237-75fec2a0320b" eyebrow="About us" title={<>A journey beyond <em className="not-italic">the ordinary</em></>} />
      <section className="py-24">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <p className="text-2xl leading-[1.6] text-ink">{site.name} is a licensed tour operator in Arusha. We design private, tailor-made journeys across Tanzania, from the Serengeti and the Ngorongoro Crater to the summit of Kilimanjaro and the beaches of Zanzibar.</p>
            <p className="mt-8 text-lg leading-8 text-ink/75">Because we live here, we plan with first-hand knowledge: where the migration herds are each month, which camp sits closest to the river crossings, which Kilimanjaro route suits you, which guide your children will love.</p>
          </Reveal>
          <Reveal delay={150} className="relative aspect-[4/5] overflow-hidden">
            <Image src={img("1710077539513-6d0b9cf273e2", 1400)} alt="Travellers on a safari vehicle" fill sizes="50vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="bg-sand py-24">
        <div className="container-x">
          <p className="eyebrow mb-4">Why travel with us</p>
          <div className="mt-8 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 100}>
                <p className="text-4xl font-light text-ochre/70">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-serif text-2xl">{t}</h3>
                <p className="mt-3 leading-7 text-ink/70">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="team" className="py-24">
        <div className="container-x">
          <p className="eyebrow mb-4">Meet the team</p>
          <h2 className="h-display max-w-3xl text-4xl sm:text-5xl">The people behind your journey</h2>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-ink/70">We are a small team based in Arusha, at the foot of Mount Meru. Every safari is planned personally, from your first message to the moment you fly home.</p>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(team as string[][]).map(([role, d]) => (
              <div key={role} className="flex gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-medium text-linen">{role.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
                <div><p className="font-serif text-xl">{role}</p><p className="mt-1 leading-7 text-ink/70">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-line py-20">
        <div className="container-x flex flex-wrap justify-center gap-x-16 gap-y-6 text-center">
          {site.credentials.map((c) => <div key={c.name}><p className="font-serif text-2xl">{c.name}</p><p className="text-sm text-stone">{c.detail}</p></div>)}
        </div>
      </section>
      <CtaBand title="Talk to our travel team" text="Tell us your dates and what you would love to see." />
    </>
  );
}
