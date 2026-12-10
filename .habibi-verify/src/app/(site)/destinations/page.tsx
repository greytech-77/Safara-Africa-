import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { Band, H2, ImageCards } from "@/components/detail/Cards";
import { destinations, getDestination, REGIONS } from "@/content/destinations";
import { img } from "@/content/site";

export const metadata: Metadata = { title: "Destinations", description: "Tanzania’s national parks, mountains and islands, and safaris in Kenya, Uganda and Rwanda." };

const blurbs: Record<string, string> = {
  "Northern Circuit": "The classic safari: the Serengeti, the Ngorongoro Crater, Tarangire and Lake Manyara, all within reach of Arusha.",
  "Southern Circuit": "Wild, remote and uncrowded parks, best reached by light aircraft.",
  "Western Tanzania": "Chimpanzees in the forests above Lake Tanganyika.",
  Mountains: "Kilimanjaro, the Roof of Africa, Mount Meru, Ol Doinyo Lengai and the Usambara hills.",
  "Coast & islands": "Spice islands, coral reefs and white sand on the Indian Ocean.",
  Kenya: "The Maasai Mara, Amboseli and Samburu: the home of the classic safari.",
  Uganda: "Mountain gorillas, chimpanzees and the source of the Nile.",
  Rwanda: "Gorillas in the Virunga volcanoes, the Land of a Thousand Hills.",
};

// one-line country descriptions (from the earlier Safara project)
const countryLine: Record<string, string> = {
  tanzania: "The Serengeti, Ngorongoro, Kilimanjaro and Zanzibar in one country.",
  kenya: blurbs.Kenya,
  uganda: blurbs.Uganda,
  rwanda: blurbs.Rwanda,
};

const card = (d: (typeof destinations)[number]) => ({ title: d.name, text: countryLine[d.slug] ?? d.teaser, image: img(d.image, 1000), href: `/destinations/${d.slug}` });

export default function DestinationsPage() {
  const countries = ["tanzania", "kenya", "uganda", "rwanda"].map((s) => getDestination(s)).filter((d) => !!d);
  const groups: { key: string; items: typeof destinations; country?: string }[] = [
    ...REGIONS.map((r) => ({ key: r as string, items: destinations.filter((d) => d.country === "Tanzania" && d.kind !== "country" && d.region === r) })),
    ...["Kenya", "Uganda", "Rwanda"].map((c) => ({ key: c, country: c.toLowerCase(), items: destinations.filter((d) => d.country === c && d.kind !== "country") })),
  ].filter((g) => g.items.length);

  return (
    <>
      <PageHero image="1580145575237-75fec2a0320b" eyebrow="Where we travel" title={<>Tanzania & <span className="hand">East Africa</span></>} intro="We are based in Tanzania and plan safaris across East Africa. Most journeys combine more than one place, in whatever order suits you." />

      <Band tone="cream" label="Countries">
        <ImageCards columns={4} items={countries.map(card)} />
      </Band>

      {groups.map((g, i) => (
        <Band key={g.key} tone={i % 2 ? "cream" : "white"} label={g.key}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <H2>{g.key}</H2>
              <p className="mt-3 leading-7 text-ink/75">{blurbs[g.key]}</p>
            </div>
            {g.country && (
              <Link href={`/destinations/${g.country}`} className="rounded-full border border-line-strong px-6 py-3 text-[15px] font-medium text-ink transition-colors hover:border-ink">
                {g.key} overview
              </Link>
            )}
          </div>
          <div className="mt-8">
            <ImageCards items={g.items.map(card)} />
          </div>
        </Band>
      ))}

      <CtaBand title="Ready to plan your safari?" />
    </>
  );
}
