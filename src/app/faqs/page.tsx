import type { Metadata } from "next";
import TripsBand from "@/components/TripsBand";
import { popularTrips } from "@/content/trip-cards";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { faqs } from "@/content/faqs";

export const metadata: Metadata = { title: "Questions", alternates: { canonical: "/faqs" }, description: "Answers to common questions about planning a safari, travelling in Tanzania and climbing Kilimanjaro." };

// each question has an anchor (e.g. /faqs#are-your-safaris-suitable-for-children), used by the homepage cards
const anchor = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export default function FaqsPage() {
  return (
    <>
      <PageHero image="1631646109248-a7264aae1790" eyebrow="Good to know" title={<>Your <em className="not-italic">questions</em></>} />
      <section className="py-[48px] lg:py-[64px]">
        <div className="container-x max-w-4xl space-y-16">
          {faqs.map((g) => (
            <div key={g.group}>
              <h2 className="h-display mb-6 text-4xl">{g.group}</h2>
              <div className="divide-y divide-line border-y border-line">
                {g.items.map(([q, a]) => (
                  <details key={q} id={anchor(q)} className="group scroll-mt-[120px] py-5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl">
                      {q}<span className="text-2xl text-ochre transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 max-w-3xl leading-8 text-ink/75">{a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <TripsBand cards={popularTrips(8)} />

      <CtaBand title="Still have a question?" text="Ask our team. We usually reply within one working day." />
    </>
  );
}
