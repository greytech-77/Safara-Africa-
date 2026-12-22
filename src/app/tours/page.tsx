import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TourFilter from "@/components/TourFilter";
import CtaBand from "@/components/CtaBand";
import Link from "next/link";
import { itineraries, toItineraryCard } from "@/content/itineraries";
import { EXPERIENCE_CARDS } from "@/content/experiences";

export const metadata: Metadata = {
  title: "Safaris and tours in Tanzania, Kenya, Uganda and Rwanda",
  alternates: { canonical: "/tours" },
  description: "Private safaris from three days to two weeks, the Great Migration, Kilimanjaro and Mount Meru climbs, and Zanzibar stays, with guide prices.",
};

// trips with a price come first, so the first screen shows what things cost
const cards = itineraries.map(toItineraryCard).sort((a, b) => Number(a.from === null) - Number(b.from === null));
// the Experience dropdown: the experiences (drafts left out), then Family and Friends
const experiences = [...EXPERIENCE_CARDS.map((e) => ({ key: e.key, label: e.name })), { key: "family", label: "Family" }, { key: "friends", label: "Friends & Groups" }];

export default function ToursPage() {
  return (
    <>
      <PageHero center script image="/images/hero/rhino-green-grass.jpg" title="Embark on the best journeys" intro="Every journey can be adjusted or tailor-made around your interests: dates, lodges, length and pace." />
      <section className="bg-linen py-12 lg:py-16"><div className="container-x">
        <p className="mb-6 text-center text-[15px] text-stone">
          New to safari? Start with our <Link href="/travel-styles/classic-safari" className="text-ink underline decoration-gold-light underline-offset-4 transition-colors hover:decoration-ink">Wildlife &amp; Big Five safaris</Link>.
        </p>
        <TourFilter cards={cards} experiences={experiences} />
      </div></section>
      <CtaBand center image={false} single />
    </>
  );
}
