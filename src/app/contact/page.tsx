import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import LeapingWildebeest from "@/components/LeapingWildebeest";
import { getItinerary } from "@/content/itineraries";
import { getDestination } from "@/content/destinations";
import { getLodge } from "@/content/lodges";
import { STYLE_PREFILL, type StyleSlug } from "@/content/style-pages";
import { getExperiencePage } from "@/content/experiences";

export const metadata: Metadata = {
  title: { absolute: "Plan your journey - Safara Africa" },
  alternates: { canonical: "/contact" },
  description:
    "Tell us your dates and what you would love to see. A safari consultant replies within one working day with ideas and a free, no-obligation quote for your private safari.",
};

// ?trip=<tour-slug> or ?destination=<slug> pre-selects the Destination field (and passes the journey title along).
function prefill(tripSlug?: string, destSlug?: string): { destination: string; trip: string } {
  const it = tripSlug ? getItinerary(tripSlug) : undefined;
  if (it) {
    const trip = it.titleAccent ? `${it.title} ${it.titleAccent}` : it.title;
    if (["Kenya", "Uganda", "Rwanda"].includes(it.country)) return { destination: it.country, trip };
    if (it.category === "Kilimanjaro" || it.category === "Trekking") return { destination: "Kilimanjaro climb", trip };
    if (it.category === "Safari & Beach") return { destination: "Safari & Zanzibar", trip };
    if (it.category === "Zanzibar" || it.category === "Beach") return { destination: "Zanzibar only", trip };
    return { destination: "Tanzania safari", trip };
  }
  const d = destSlug ? getDestination(destSlug) : undefined;
  if (d) {
    if (d.slug === "zanzibar") return { destination: "Zanzibar only", trip: "" };
    if (d.slug === "kilimanjaro") return { destination: "Kilimanjaro climb", trip: "" };
    if (["Kenya", "Uganda", "Rwanda"].includes(d.country)) return { destination: d.country, trip: "" };
    if (d.country === "Tanzania") return { destination: "Tanzania safari", trip: "" };
  }
  return { destination: "", trip: "" };
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const base = prefill(one(sp.trip), one(sp.destination));
  // ?style=<travel-style slug> (from the travel-style pages) pre-fills comfort or "travelling as", and the destination when none is set
  const fromStyle = STYLE_PREFILL[one(sp.style) as StyleSlug];
  // ?lodge=<lodge slug> (from "Ask about availability" on a lodge page) names the lodge and pre-fills its country
  const lodge = getLodge(one(sp.lodge) ?? "");
  const fromLodge = lodge ? { destination: lodge.country === "Tanzania" ? "Tanzania safari" : lodge.country, trip: `Stay at ${lodge.name}` } : undefined;
  // ?experience=<slug> (from "Add this to my safari" on an experience page) names the experience
  const exp = getExperiencePage(one(sp.experience) ?? "");
  const fromExp = exp ? { trip: exp.contact } : undefined;
  const destination = base.destination || fromStyle?.destination || fromLodge?.destination || "";
  const trip = base.trip || fromStyle?.trip || fromLodge?.trip || fromExp?.trip || "";
  const tripLabel = !base.trip && !fromStyle?.trip && !fromLodge?.trip && fromExp ? "Add to my safari" : undefined;
  const comfort = fromStyle?.comfort ?? "";
  const travelling = fromStyle?.travelling ?? "";

  return (
    <>
      {/* space under the fixed (white) header */}

      {/* entrance: left column slides in from the left, the form from the right (.slide-from-* in globals.css) */}
      <div className="grid overflow-x-clip lg:grid-cols-[2fr_3fr]">
        {/* LEFT: the leap (below the form on phones, so the first field is on the first screen) */}
        <section aria-labelledby="leap-title" className="order-2 border-t border-line bg-linen lg:border-r lg:border-t-0 lg:order-none">
          {/* stays in view beside the form on desktop */}
          <div className="slide-from-left flex flex-col items-center justify-center px-6 py-12 text-center sm:px-10 lg:sticky lg:top-[101px] lg:min-h-[calc(100vh-101px)] lg:py-10">
            <p className="text-[13px] font-semibold tracking-[0.12em] text-gold-dark">PLAN YOUR JOURNEY</p>
            <h2 id="leap-title" className="mt-4 font-serif text-[44px] font-medium leading-[1.05] text-ink md:text-[54px]">
              Take the <span className="hand text-gold-dark">leap</span>
            </h2>
            <p className="mt-4 max-w-[420px] font-serif text-[21px] leading-[1.4] text-[#4A4F57] md:text-[23px]">
              Africa moves to an older rhythm. Tell us when you&rsquo;d like to hear it.
            </p>
            <div className="mt-6 w-full max-w-[260px] sm:max-w-[320px] lg:w-[min(440px,46vh)] lg:max-w-none">
              <LeapingWildebeest />
            </div>
            <ul aria-label="Why plan with us" className="mt-6 flex flex-col items-center gap-1 text-[13px] font-medium leading-[1.9] tracking-[0.12em] text-[#6B665E]">
              {["LOCAL SAFARI EXPERTS", "TRULY TAILOR-MADE", "REPLY WITHIN 1 WORKING DAY"].map((t) => (
                <li key={t} className="whitespace-nowrap">{t}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* RIGHT: the form */}
        <section aria-labelledby="enquiry-title" className="bg-linen px-5 py-8 sm:px-10 lg:py-[64px]">
          <div className="slide-from-right mx-auto max-w-[640px]">
            <h1 id="enquiry-title" className="font-serif text-[42px] font-medium leading-[1.05] text-ink md:text-[56px]">
              Let&rsquo;s start planning
            </h1>
            <p className="mt-3 text-[16px] lg:mt-5 leading-[1.75] text-[#4A4F57]">
              Tell us your dates and what you would love to see. A safari consultant will reply within one working day with ideas and a free,
              no-obligation quote.
            </p>
            <div className="mt-8 lg:mt-10">
              <EnquiryForm defaultDestination={destination} trip={trip} tripLabel={tripLabel} defaultComfort={comfort} defaultTravelling={travelling} />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
