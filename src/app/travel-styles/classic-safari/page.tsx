// Classic Wildlife Safari: the Big 5 across Tarangire, the Serengeti and the Ngorongoro Crater (shared SimpleStylePage template).
import SimpleStylePage from "@/components/style/SimpleStylePage";
import { styleMetadata } from "@/content/style-pages";

export const metadata = styleMetadata("classic-safari");

export default function ClassicSafariPage() {
  return (
    <SimpleStylePage
      slug="classic-safari"
      hero={{
        title: "Classic",
        italic: "wildlife safari",
        alt: "Two black rhinos standing on open green grassland in Tanzania",
        image: "/images/hero/tanzania-black-rhinos.jpg",
        position: "object-[center_70%]",
      }}
      intro={{
        script: "Your first safari",
        line: "Three parks in a week, and the best chance of seeing the Big 5.",
        text: "Elephants in Tarangire, the open plains of the Serengeti and a morning in the Ngorongoro Crater, with your own guide and vehicle the whole way.",
      }}
      trips={{ title: "Classic safaris" }}
      points={{ title: "What makes it", italic: "a classic" }}
      closing={{ heading: ["Start with", "the classic"], line: "Tell us your dates and who is coming. We reply within one working day with a plan and a price." }}
      cta="Plan a classic safari"
    />
  );
}
