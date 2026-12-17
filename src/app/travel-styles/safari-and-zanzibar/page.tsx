// Safari & Zanzibar: game drives in the northern parks, then beach days on Zanzibar (shared SimpleStylePage template).
import SimpleStylePage from "@/components/style/SimpleStylePage";
import { styleMetadata } from "@/content/style-pages";

export const metadata = styleMetadata("safari-and-zanzibar");

export default function SafariAndZanzibarPage() {
  return (
    <SimpleStylePage
      slug="safari-and-zanzibar"
      hero={{
        title: "Safari &",
        italic: "Zanzibar",
        image: "/images/hero/zanzibar-dhow-turquoise-sea.jpg",
        alt: "A wooden boat moored in turquoise water off Zanzibar, with a catamaran sailing behind",
        position: "object-[30%_center]",
      }}
      intro={{
        script: "Bush to beach",
        line: "A week in the parks, then the Indian Ocean.",
        text: "Start with game drives in Tarangire, the Serengeti and the Ngorongoro Crater, then fly to Zanzibar for white sand, Stone Town and slow days by the sea.",
      }}
      trips={{ title: "Safari and beach", italic: "trips" }}
      points={{ title: "How the trip", italic: "fits together" }}
      closing={{ heading: ["Dust, then", "sand"], line: "Tell us your dates and how many beach days you would like. We reply within one working day." }}
      cta="Plan safari and Zanzibar"
    />
  );
}
