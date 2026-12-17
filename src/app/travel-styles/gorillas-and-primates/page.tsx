// Gorillas & Primates: mountain gorillas and chimpanzees in Rwanda and Uganda (shared SimpleStylePage template).
import SimpleStylePage from "@/components/style/SimpleStylePage";
import { styleMetadata } from "@/content/style-pages";

export const metadata = styleMetadata("gorillas-and-primates");

export default function GorillasAndPrimatesPage() {
  return (
    <SimpleStylePage
      slug="gorillas-and-primates"
      hero={{
        title: "Gorillas &",
        italic: "primates",
        image: "/images/hero/mountain-gorilla-close-up.jpg",
        alt: "Close-up of a mountain gorilla's face looking out through green leaves",
        position: "object-[40%_35%]",
      }}
      intro={{
        script: "Into the forest",
        line: "An hour with a gorilla family is one of the great wildlife moments.",
        text: "Trek to mountain gorillas in Rwanda’s Volcanoes or Uganda’s Bwindi, and look for chimpanzees in Kibale. Permits are limited, so plan early.",
      }}
      trips={{ title: "Gorilla", italic: "trips" }}
      points={{ title: "Planning", italic: "a gorilla trek" }}
      closing={{ heading: ["Meet the", "gorillas"], line: "Tell us your dates and we will check permits for you. We reply within one working day." }}
      cta="Plan a gorilla trek"
    />
  );
}
