import type { Metadata } from "next";
import Link from "next/link";

// "Our story": a quiet founder's page. Four parts: the story with a signature, one wide photo, mission and vision,
// and a gentle invitation to write. Text in [BRACKETS] is a placeholder for the owner to fill in.
// Colours are this page's own (warmer than the rest of the site), kept here so they are easy to find.
export const metadata: Metadata = {
  title: { absolute: "Our Story | Safara Africa Expeditions" },
  description: "How Safara Africa Expeditions began in Arusha, and the mission and vision that guide every journey we plan.",
  alternates: { canonical: "/about" },
};

const C = {
  page: "#FBF9F5",
  band: "#F3EEE6",
  heading: "#2B211A",
  story: "#3D3128",
  small: "#5C4F45",
  label: "#8A6A3E",
  button: "#5A3E2B",
  placeholder: "#E8DFD2",
};

const label = "text-[12px] font-semibold uppercase tracking-[0.24em]";

const story = [
  "Safara Africa Expeditions began in Arusha in [YEAR], out of love for this land and the people who live on it.",
  "[FOUNDER NAME] [A FEW WORDS ABOUT YOUR BACKGROUND — where you grew up, how you came to know the parks, the people who taught you]. Over the years, one thing became clear: a journey here can stay with a person for the rest of their life. It deserves to be planned with care.",
  "We are still a young company, and we are growing gently, on purpose. We would rather know each traveller by name than count them in numbers. When you travel with us, you are not a booking. You are our guest.",
  "[WHAT THE NAME “SAFARA” MEANS TO YOU, in one or two sentences.]",
];

const pillars = [
  {
    id: "mission",
    label: "Our mission",
    statement: "To welcome every traveller with honesty, warmth and care, and to plan each journey as if it were for our own family.",
    text: "We listen before we plan. We tell you the truth about seasons, distances and costs, even when it is not what you hoped to hear. And we stay beside you from the first message to the moment you return home.",
  },
  {
    id: "vision",
    label: "Our vision",
    statement: "To be the safari company travellers trust most in East Africa — not the biggest, but the one people remember with gratitude.",
    text: "We hope that every journey we plan leaves our guests a little changed, and leaves the wild places and the communities who protect them a little stronger than before.",
  },
];

export default function AboutPage() {
  return (
    <div style={{ backgroundColor: C.page }}>
      {/* 1. Our story */}
      <section aria-labelledby="story-title" className="soft-fade px-5 pb-20 pt-20 sm:px-8 lg:pb-24 lg:pt-[112px]">
        <div className="mx-auto max-w-[660px]">
          <p className={`${label} text-center`} style={{ color: C.label }}>Our story</p>
          <h1 id="story-title" className="mt-5 text-balance text-center font-serif text-[36px] font-medium leading-[1.15] sm:text-[44px] lg:text-[52px]" style={{ color: C.heading }}>
            We began with a simple wish: that everyone who comes to East Africa feels welcome here.
          </h1>
          <div className="mt-12 space-y-7 font-serif text-[20px] leading-[1.7] sm:text-[22px]" style={{ color: C.story }}>
            {story.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-14 flex flex-col items-center text-center">
            {/* TODO: replace with the founder's photo, e.g. <Image src="/images/team/founder.jpg" alt="[Founder Name]" width={72} height={72} className="rounded-full object-cover" /> */}
            <span aria-hidden className="block h-[72px] w-[72px] rounded-full" style={{ backgroundColor: C.placeholder }} />
            <p className="mt-4 font-serif text-[28px] italic leading-tight" style={{ color: C.heading }}>[Founder Name]</p>
            <p className="mt-1 text-[14px]" style={{ color: C.small }}>Founder, Safara Africa Expeditions</p>
          </div>
        </div>
      </section>

      {/* 2. Wide photo */}
      <div className="soft-fade px-5 sm:px-8">
        {/* TODO: add the photo, e.g. <Image src="/images/about/[FILE].jpg" alt="[DESCRIBE THE PHOTO]" fill sizes="(min-width:1120px) 1120px, 100vw" className="object-cover" /> inside this box, and remove the label */}
        <div className="relative mx-auto flex aspect-[21/9] w-full max-w-[1120px] items-center justify-center overflow-hidden" style={{ backgroundColor: C.placeholder }}>
          <span className="px-4 text-center text-[14px]" style={{ color: C.small }}>Your team, or a place you love</span>
        </div>
      </div>

      {/* 3. Mission and vision */}
      <section aria-label="Mission and vision" className="soft-fade px-5 py-20 sm:px-8 lg:py-[104px]">
        <div className="mx-auto grid max-w-[1040px] gap-14 md:grid-cols-2 md:gap-16">
          {pillars.map((p) => (
            <div key={p.id}>
              <h2 id={`${p.id}-title`} className={label} style={{ color: C.label }}>{p.label}</h2>
              <p className="mt-4 font-serif text-[26px] font-medium leading-[1.3] sm:text-[32px]" style={{ color: C.heading }}>{p.statement}</p>
              <p className="mt-5 text-[16px] leading-[1.75]" style={{ color: C.small }}>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Gentle closing */}
      <section aria-labelledby="closing-title" className="soft-fade px-5 py-20 sm:px-8 lg:py-24" style={{ backgroundColor: C.band }}>
        <div className="mx-auto max-w-[620px] text-center">
          <h2 id="closing-title" className="text-balance font-serif text-[30px] font-medium leading-[1.25] sm:text-[36px]" style={{ color: C.heading }}>
            If you are dreaming of East Africa, we would be glad to listen.
          </h2>
          <p className="mt-5 text-[16px] leading-[1.75]" style={{ color: C.small }}>
            Tell us a little about yourself and the journey you have in mind. There is no rush, and no obligation.
          </p>
          <Link
            href="/contact"
            className="mt-9 inline-flex min-h-[48px] items-center justify-center px-8 text-[15px] font-medium text-white transition-opacity duration-200 hover:opacity-90"
            style={{ backgroundColor: C.button }}
          >
            Write to us
          </Link>
        </div>
      </section>
    </div>
  );
}
