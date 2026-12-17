import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TourFilter from "@/components/TourFilter";
import CtaBand from "@/components/CtaBand";
import { itineraries, toItineraryCard } from "@/content/itineraries";

export const metadata: Metadata = {
  title: "Safaris and tours in Tanzania, Kenya, Uganda and Rwanda",
  alternates: { canonical: "/tours" },
  description: "Private safaris from three days to two weeks, the Great Migration, Kilimanjaro and Mount Meru climbs, and Zanzibar stays, with guide prices.",
};

// trips with a price come first, so the first screen shows what things cost
const cards = itineraries.map(toItineraryCard).sort((a, b) => Number(a.from === null) - Number(b.from === null));

export default function ToursPage() {
  return (
    <>
      <PageHero center script image="/images/hero/impala-pair-grassland.jpg" title="Embark on the best journeys" intro="Every journey can be adjusted or tailor-made around your interests: dates, lodges, length and pace." />
      <section className="bg-linen py-12 lg:py-16"><div className="container-x"><TourFilter cards={cards} /></div></section>
      <CtaBand center image="/images/hero/gazelles-grazing-plains.jpg" />
    </>
  );
}
