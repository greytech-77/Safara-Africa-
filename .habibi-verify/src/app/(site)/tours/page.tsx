import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import TourFilter from "@/components/TourFilter";
import CtaBand from "@/components/CtaBand";
import { itineraries, toItineraryCard } from "@/content/itineraries";

export const metadata: Metadata = {
  title: "Tanzania tours and safaris",
  description: "Safaris from one day to two weeks, the Great Migration, Kilimanjaro and Mount Meru climbs, and Zanzibar stays, each with prices.",
};

export default function ToursPage() {
  return (
    <>
      <PageHero image="1518459384564-ecfd8e80721f" eyebrow="Sample trips with prices" title={<>Our <em className="not-italic">journeys</em></>} intro="Start from one and we will change the dates, lodges and length to suit you, or design something new." />
      <section className="py-20 lg:py-28"><div className="container-x"><TourFilter cards={itineraries.map(toItineraryCard)} /></div></section>
      <CtaBand />
    </>
  );
}
