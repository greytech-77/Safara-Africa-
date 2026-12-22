// Wildlife & Big Five: every game-drive safari in Tanzania and Kenya (shared SimpleStylePage template).
import SimpleStylePage from "@/components/style/SimpleStylePage";
import { styleMetadata } from "@/content/style-pages";

export const metadata = styleMetadata("classic-safari");

export default function ClassicSafariPage() {
  return (
    <SimpleStylePage
      slug="classic-safari"
      hero={{
        title: "Wildlife &",
        italic: "Big Five",
        alt: "Two black rhinos standing on open green grassland in Tanzania",
        image: "/images/hero/tanzania-black-rhinos.jpg",
        position: "object-[center_70%]",
      }}
      intro={{
        script: "Into the great parks",
        line: "Game drives in Tanzania and Kenya, with the best chance of seeing the Big Five.",
        text: "Elephants in Tarangire, the open plains of Serengeti, a morning in Ngorongoro Crater or the big cats of Maasai Mara. Every trip here is built around game drives, from three days to twelve.",
      }}
      trips={{ title: "Wildlife safaris" }}
      points={{ title: "What you", italic: "can expect" }}
      closing={{ heading: ["Plan your", "wildlife safari"], line: "Tell us your dates and who is coming. We reply within one working day with a plan and a price." }}
      cta="Plan a wildlife safari"
    />
  );
}
