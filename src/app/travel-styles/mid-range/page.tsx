// Mid-range Safaris: every safari with a mid-range level (shared SimpleStylePage template). The cards lead with the
// mid-range price and open each trip with Mid-range selected. The matching Luxury page is /travel-styles/private-luxury.
import type { Metadata } from "next";
import SimpleStylePage from "@/components/style/SimpleStylePage";

export const metadata: Metadata = {
  title: "Mid-range safaris in Tanzania and East Africa",
  description: "Private safaris with comfortable lodges and tented camps, your own guide and vehicle, and guide prices for the mid-range level of every trip.",
  alternates: { canonical: "/travel-styles/mid-range" },
};

export default function MidRangePage() {
  return (
    <SimpleStylePage
      slug="mid-range"
      hero={{
        title: "Mid-range",
        italic: "safaris",
        alt: "Thomson’s gazelles grazing on the dry golden plains of Serengeti",
        image: "/images/hero/gazelles-grazing-plains.jpg",
        position: "object-[center_70%]",
      }}
      intro={{
        script: "Comfort, well placed",
        line: "The same parks and the same private guide, in comfortable lodges and camps.",
        text: "Every safari here has a mid-range level. You still have your own vehicle and guide; the difference is where you sleep. Each card shows the mid-range price, and opens the trip with Mid-range selected.",
      }}
      trips={{ title: "Mid-range trips" }}
      points={{ title: "What you", italic: "can expect" }}
      closing={{ heading: ["Plan a", "mid-range safari"], line: "Tell us your dates and who is coming. We reply within one working day with a plan and a price." }}
      cta="Plan a mid-range safari"
    />
  );
}
