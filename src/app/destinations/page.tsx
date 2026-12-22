import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionNav from "@/components/detail/SectionNav";
import { H2 } from "@/components/detail/Cards";
import { destinations, getDestination, REGIONS, type Place } from "@/content/destinations";
import { countryPages } from "@/content/country-pages";
import { img } from "@/content/site";

export const metadata: Metadata = { title: "Destinations", alternates: { canonical: "/destinations" }, description: "The parks, mountains and islands of Tanzania, Kenya, Uganda and Rwanda: where each one is, when to go and what you will see." };

const blurbs: Record<string, string> = {
  "Northern Circuit": "The classic safari: Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara, all within reach of Arusha.",
  "Southern Circuit": "Wild, remote and uncrowded parks, best reached by light aircraft.",
  "Western Tanzania": "Chimpanzees in the forests above Lake Tanganyika.",
  Mountains: "Kilimanjaro, the Roof of Africa, Mount Meru, Ol Doinyo Lengai and the Usambara hills.",
  "Coast & islands": "Spice islands, coral reefs and white sand on the Indian Ocean.",
  Kenya: "Maasai Mara, Amboseli and Samburu: the home of the classic safari.",
  Uganda: "Mountain gorillas, chimpanzees and the source of the Nile.",
  Rwanda: "Gorillas in the Virunga volcanoes, the Land of a Thousand Hills.",
};

const countryLine: Record<string, string> = {
  tanzania: "Serengeti, Ngorongoro, Kilimanjaro and Zanzibar in one country.",
  kenya: blurbs.Kenya,
  uganda: blurbs.Uganda,
  rwanda: blurbs.Rwanda,
};

const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? "" : "s"}`;

// Photo zoom and gradient deepening on hover, shared by the country and place tiles.
const zoom = "object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100";
const shade = "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-90";

// Photo tile: name and teaser on a dark gradient; the photo zooms slowly and the text lifts a little on hover.
function PlaceTile({ p, wide }: { p: Place; wide?: boolean }) {
  return (
    <Link
      href={`/destinations/${p.slug}`}
      className={`group relative block isolate overflow-hidden rounded-2xl bg-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink ${wide ? "aspect-[4/5] sm:aspect-[16/7]" : "aspect-[4/5] sm:aspect-[5/4]"}`}
    >
      <Image src={img(p.image, 1400)} alt="" fill quality={85} sizes={wide ? "(min-width:1024px) 60vw, 85vw" : "(min-width:1024px) 30vw, (min-width:640px) 50vw, 85vw"} className={zoom} />
      <span aria-hidden className={shade} />
      <span className="absolute inset-x-0 bottom-0 p-5 text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none sm:p-6">
        <span className="block font-serif text-[1.6rem] leading-tight sm:text-[1.9rem]">{p.name}</span>
        <span className="mt-1.5 block max-w-[46ch] text-[15px] leading-6 text-white/90">{p.teaser}</span>
      </span>
    </Link>
  );
}

export default function DestinationsPage() {
  const countries = ["tanzania", "kenya", "uganda", "rwanda"].map((s) => getDestination(s)).filter((d): d is Place => !!d);
  const groups: { key: string; id: string; country: string; items: Place[]; overview?: string }[] = [
    ...REGIONS.map((r) => ({ key: r as string, country: "Tanzania", items: destinations.filter((d) => d.country === "Tanzania" && d.kind !== "country" && d.region === r) })),
    ...["Kenya", "Uganda", "Rwanda"].map((c) => ({ key: c, country: c, overview: c.toLowerCase(), items: destinations.filter((d) => d.country === c && d.kind !== "country") })),
  ]
    .filter((g) => g.items.length)
    .map((g) => ({ ...g, id: slugify(g.key) }));

  const placeCount = (c: string) => destinations.filter((d) => d.country === c && d.kind !== "country").length;
  const links = [...(countries.length > 1 ? [{ id: "countries", label: "Countries" }] : []), ...groups.map((g) => ({ id: g.id, label: g.key }))];

  return (
    <>
      <PageHero script center tall soft position="center 30%" image="/images/hero/lionesses-yawning.jpg" title={countries.length > 1 ? "Tanzania and East Africa" : "Parks, peaks and islands of Tanzania"} />

      <SectionNav label="Destinations" links={links} />

      {countries.length > 1 && (
        <section id="countries" aria-label="Countries" className="scroll-mt-[170px] bg-linen py-[56px] lg:py-[80px]">
          <div className="container-x">
            <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {countries.map((c, i) => (
                <Reveal as="li" key={c.slug} delay={i * 110}>
                  <Link href={`/destinations/${c.slug}`} className="group relative block aspect-[3/4] isolate overflow-hidden rounded-2xl bg-tint focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                    <Image src={countryPages[c.slug]?.heroImage ?? c.heroImage ?? img(c.image, 1000)} alt="" fill quality={85} sizes="(min-width:1024px) 25vw, 50vw" className={zoom} />
                    <span aria-hidden className={shade} />
                    <span className="absolute inset-x-0 bottom-0 p-4 text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 motion-reduce:transition-none sm:p-6">
                      <span className="block text-[12px] uppercase tracking-[0.14em] text-white/85">{plural(placeCount(c.country), "place")}</span>
                      <span className="mt-1 block font-serif text-[1.8rem] leading-tight sm:text-[2.4rem]">{c.name}</span>
                      {/* fixed three-line box so the names line up across the row */}
                      <span className="mt-2 hidden min-h-[4.5rem] text-[15px] leading-6 text-white/90 sm:block">{countryLine[c.slug] ?? c.teaser}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {groups.map((g) => (
        <section key={g.key} id={g.id} aria-label={g.key} className="scroll-mt-[170px] border-t border-line bg-linen py-[56px] lg:py-[80px]">
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14">
            <Reveal as="header" className="lg:sticky lg:top-[190px] lg:self-start">
              <H2>{g.key}</H2>
              <p className="mt-4 leading-7 text-body">{blurbs[g.key]}</p>
              <ul className="mt-6 hidden border-t border-line lg:block">
                {g.items.map((p) => (
                  <li key={p.slug} className="border-b border-line">
                    <Link href={`/destinations/${p.slug}`} className="group flex items-center justify-between gap-4 py-3 text-[16px] text-ink transition-colors hover:text-gold">
                      {p.name}
                      <Arrow className="text-stone transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
              {g.overview && (
                <Link href={`/destinations/${g.overview}`} className="btn-secondary mt-8">
                  {g.key} overview
                </Link>
              )}
            </Reveal>
            {/* phones: a swipeable row that snaps tile by tile; from sm up: a two-column grid */}
            <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0">
              {g.items.map((p, i) => {
                const wide = g.items.length % 2 === 1 && i === 0;
                return (
                  <Reveal key={p.slug} delay={(i % 2) * 120} className={`w-[82%] shrink-0 snap-start sm:w-auto ${wide ? "sm:col-span-2" : ""}`}>
                    <PlaceTile p={p} wide={wide} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <CtaBand title="Ready to plan your safari?" image={false} center single />
    </>
  );
}
