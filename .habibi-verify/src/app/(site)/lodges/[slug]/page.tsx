import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import LodgeHero from "@/components/lodge/LodgeHero";
import LodgeGallery from "@/components/lodge/LodgeGallery";
import RoomPicker from "@/components/lodge/RoomPicker";
import SectionNav, { type SectionLink } from "@/components/detail/SectionNav";
import SectionHeading from "@/components/home/SectionHeading";
import JourneyCarousel from "@/components/style/JourneyCarousel";
import ClosingCTA from "@/components/style/ClosingCTA";
import { lodges, getLodge, lodgeImg } from "@/content/lodges";
import type { LodgeDetails } from "@/content/lodge-details";
import { countrySlug, lodgeDestination, lodgeTours, nearbyLodges } from "@/content/lodge-pages";
import { toCard } from "@/content/style-pages";
import { waLink } from "@/lib/whatsapp";

export function generateStaticParams() { return lodges.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = getLodge((await params).slug);
  return l ? { title: l.name, description: l.summary ?? `${l.name}, ${l.area}, ${l.country}` } : {};
}

const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const body = "text-[17px] font-light leading-[1.8] text-body";
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const SITE = "https://www.safaraafrica.com";
const abs = (src: string) => (src.startsWith("/") ? SITE + encodeURI(src) : src);

const KNOW: [keyof NonNullable<LodgeDetails["goodToKnow"]>, string][] = [
  ["children", "Children"], ["meals", "Meals"], ["wifi", "Wi-Fi and power"], ["climate", "Climate"], ["accessibility", "Accessibility"], ["nights", "Nights we suggest"],
];

export default async function LodgePage({ params }: { params: Promise<{ slug: string }> }) {
  const l = getLodge((await params).slug);
  if (!l) notFound();

  const dest = lodgeDestination(l);
  const heroImage = lodgeImg(l.image, 2400);
  const journeys = lodgeTours(l).sort((a, b) => a.price - b.price).map(toCard);
  const nearby = nearbyLodges(l);

  // photos: the captioned gallery, else the extra photos; the lightbox gets every photo once
  const gallery = (l.gallery ?? []).slice(0, 6).map((g) => ({ ...g, image: lodgeImg(g.image, 1400) }));
  const extra = (l.allPhotos ?? []).map((p) => ({ ...p, image: lodgeImg(p.image, 1400) }));
  const rows = gallery.length ? gallery : extra;
  const all = [...new Map([{ image: heroImage, alt: `${l.name}, ${l.area}` }, ...gallery, ...extra].map((p) => [p.image, { image: p.image, alt: p.alt }])).values()];
  const rooms = (l.rooms ?? []).map((r) => ({ ...r, image: lodgeImg(r.image, 1000) }));
  const day = (l.day ?? []).slice(0, 5);
  const know = KNOW.filter(([k]) => l.goodToKnow?.[k]);
  const about = l.about?.length ? l.about : l.body;

  const facts = ([
    ["Style", l.style ?? l.type],
    ["Rooms", l.roomsSummary],
    ["Best for", l.bestFor && cap(l.bestFor)],
    ["Pairs with", l.pairsWith],
  ] as [string, string | undefined][]).filter((f): f is [string, string] => !!f[1]);

  const tabs: SectionLink[] = [
    { id: "lodge", label: "The lodge" },
    ...(rooms.length ? [{ id: "rooms", label: "Rooms" }] : []),
    ...(day.length ? [{ id: "day", label: "A day here" }] : []),
    ...(l.location ? [{ id: "location", label: "Location" }] : []),
    ...(know.length || l.ourTip ? [{ id: "know", label: "Good to know" }] : []),
    ...(journeys.length ? [{ id: "journeys", label: "Journeys" }] : []),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: l.name,
    description: l.summary,
    url: `${SITE}/lodges/${l.slug}`,
    image: all.slice(0, 6).map((p) => abs(p.image)),
    address: { "@type": "PostalAddress", addressLocality: l.area, addressCountry: l.country },
    ...(dest ? { containedInPlace: { "@type": "TouristDestination", name: dest.name, url: `${SITE}/destinations/${dest.slug}` } } : {}),
    ...(l.amenities?.length ? { amenityFeature: l.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })) } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* A.1 HERO */}
      <LodgeHero
        image={heroImage}
        alt={rows.length ? `${l.name}, ${l.area}` : `${l.name}: ${l.summary}`}
        crumbs={[{ label: "Camps & lodges", href: "/lodges" }, { label: l.country, href: `/lodges?country=${countrySlug(l.country)}` }, { label: l.name }]}
        label={`${l.area} · ${l.country}`}
        name={l.name}
        tagline={l.tagline ?? l.summary}
        facts={facts}
      />

      {/* A.2 IN-PAGE MENU */}
      {tabs.length > 1 && <SectionNav label={`${l.name} sections`} links={tabs} />}

      {/* A.3 ABOUT (+ the existing activities and amenities) and A.4 GALLERY */}
      <section id="lodge" aria-labelledby="about-title" className={`scroll-mt-[160px] bg-linen ${pad}`}>
        <div className={inner}>
          <SectionHeading id="about-title" title={l.aboutHeading ?? "About"} italic={l.aboutHeadingItalic ?? l.name} />
          <div className={`mt-8 grid gap-6 ${about.length > 1 ? "lg:grid-cols-2 lg:gap-16" : "max-w-[760px]"}`}>
            {about.map((p, i) => <p key={i} className={body}>{p}</p>)}
          </div>
          {(l.activities?.length || l.amenities?.length || dest) && (
            <div className="mt-12 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {l.activities?.length ? (
                <div>
                  <h3 className="text-[13px] uppercase tracking-[0.16em] text-gold">What you can do</h3>
                  <ul className="mt-3 space-y-1.5 text-[16px] text-ink">{l.activities.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
              ) : null}
              {l.amenities?.length ? (
                <div>
                  <h3 className="text-[13px] uppercase tracking-[0.16em] text-gold">At the lodge</h3>
                  <ul className="mt-3 space-y-1.5 text-[16px] text-ink">{l.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
                </div>
              ) : null}
              {dest && (
                <div>
                  <h3 className="text-[13px] uppercase tracking-[0.16em] text-gold">The park</h3>
                  <Link href={`/destinations/${dest.slug}`} className="group mt-3 inline-flex items-center gap-2 font-serif text-[24px] text-ink">
                    <span className="underline decoration-gold-light decoration-1 underline-offset-[6px] group-hover:decoration-ink">{dest.name}</span>
                    <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              )}
            </div>
          )}
          {rows.length > 0 && (
            <div className="mt-20 lg:mt-28">
              <h2 className="sr-only">Photos of {l.name}</h2>
              <LodgeGallery rows={rows} all={all} name={l.name} />
            </div>
          )}
        </div>
      </section>

      {/* A.5 WHERE YOU'LL SLEEP */}
      {rooms.length > 0 && (
        <section id="rooms" aria-labelledby="rooms-title" className={`scroll-mt-[160px] bg-sand ${pad}`}>
          <div className={inner}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <SectionHeading id="rooms-title" title="Where" italic="you’ll sleep" />
              {rooms.length > 1 && <p className="text-[16px] text-stone">Choose a room type to look inside.</p>}
            </div>
            <RoomPicker rooms={rooms} />
          </div>
        </section>
      )}

      {/* A.6 A DAY AT THE LODGE */}
      {day.length > 0 && (
        <section id="day" aria-labelledby="day-title" className={`scroll-mt-[160px] bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="day-title" title="A day" italic={`at ${l.name}`} center className="mb-14" />
            <ol className={`relative grid gap-10 md:gap-6 ${["", "md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4", "md:grid-cols-5"][day.length]}`}>
              <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line md:bottom-auto md:left-0 md:right-0 md:top-[7px] md:h-px md:w-auto" />
              {day.map((m) => (
                <li key={m.time} className="relative pl-10 md:pl-0">
                  <span aria-hidden className="absolute left-0 top-0 size-[15px] rounded-full border-[3px] border-linen bg-gold shadow-[0_0_0_1px_#8A6532] md:relative md:block" />
                  <p className="text-[13px] uppercase tracking-[0.16em] text-gold md:mt-5">{m.time}</p>
                  <div className="relative mt-4 h-[170px] overflow-hidden rounded-[4px]"><Image src={lodgeImg(m.image, 600)} alt="" fill sizes="(min-width:768px) 20vw, 100vw" className="object-cover" /></div>
                  <h3 className="mt-4 font-serif text-[24px] leading-snug text-ink">{m.title}</h3>
                  <p className="mt-1 text-[15px] font-light leading-[1.65] text-stone">{m.line}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* A.7 WHERE IT IS */}
      {l.location && (
        <section id="location" aria-labelledby="where-title" className={`scroll-mt-[160px] bg-olive ${pad} text-linen`}>
          <div className={`${inner} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <SectionHeading id="where-title" title="Where" italic="it is" light italicClassName="text-[#F0E2C8]" />
              <p className="mt-6 max-w-[520px] text-[17px] font-light leading-[1.8] text-linen/90">{l.location.text}</p>
              {l.location.mapsUrl && (
                <a href={l.location.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-[4px] border border-linen/80 px-5 text-[15px] transition-colors hover:bg-linen hover:text-olive">
                  <MapPin aria-hidden size={18} strokeWidth={1.5} /> Open in Google Maps
                </a>
              )}
            </div>
            {l.location.distances.length > 0 && (
              <div>
                <h3 className="text-[13px] uppercase tracking-[0.16em] text-[#F0E2C8]">Driving times from the lodge</h3>
                <dl className="mt-4 divide-y divide-white/20 border-y border-white/20">
                  {l.location.distances.map((d) => (
                    <div key={d.place} className="flex items-baseline justify-between gap-6 py-4">
                      <dt className="font-serif text-[22px] md:text-[24px]">{d.place}</dt>
                      <dd className="shrink-0 text-[15px] text-linen/90">{d.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </section>
      )}

      {/* A.8 GOOD TO KNOW */}
      {(know.length > 0 || l.ourTip) && (
        <section id="know" aria-labelledby="know-title" className={`scroll-mt-[160px] bg-linen ${pad}`}>
          <div className={`${inner} grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16`}>
            <div>
              <SectionHeading id="know-title" title="Good" italic="to know" />
              {l.ourTip && (
                <div className="mt-8 border-l-2 border-gold pl-5">
                  <p className="text-[13px] uppercase tracking-[0.16em] text-gold">Our tip</p>
                  <p className="mt-2 font-serif text-[22px] italic leading-[1.45] text-ink">{l.ourTip}</p>
                </div>
              )}
            </div>
            {know.length > 0 && (
              <dl className="grid gap-x-10 gap-y-8 self-start sm:grid-cols-2">
                {know.map(([k, label]) => (
                  <div key={k} className="border-t border-line pt-4">
                    <dt className="font-serif text-[24px] text-ink">{label}</dt>
                    <dd className="mt-1 text-[16px] font-light leading-[1.7] text-body">{l.goodToKnow![k]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {/* A.9 JOURNEYS THAT STAY HERE */}
      {journeys.length > 0 && (
        <section id="journeys" aria-labelledby="journeys-title" className={`scroll-mt-[160px] bg-sand ${pad}`}>
          <div className={inner}>
            <JourneyCarousel heading={<SectionHeading id="journeys-title" title="Journeys" italic="that stay here" />} items={journeys} />
          </div>
        </section>
      )}

      {/* A.10 ALSO IN THE AREA */}
      {nearby.length > 0 && (
        <section aria-labelledby="nearby-title" className={`bg-linen ${pad}`}>
          <div className={inner}>
            <SectionHeading id="nearby-title" title="Also" italic="in the area" className="mb-10" />
            <ul className="grid gap-8 md:grid-cols-3">
              {nearby.map((o) => (
                <li key={o.slug}>
                  <Link href={`/lodges/${o.slug}`} className="group block">
                    <span className="relative block h-[300px] overflow-hidden rounded-[4px] md:h-[340px]">
                      <Image src={lodgeImg(o.image, 900)} alt="" fill sizes="(min-width:768px) 30vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                    </span>
                    <span className="mt-4 block text-[13px] uppercase tracking-[0.14em] text-gold">{o.area}{o.style || o.type ? ` · ${o.style ?? o.type}` : ` · ${o.country}`}</span>
                    <span className="mt-1 block font-serif text-[28px] leading-tight text-ink group-hover:underline group-hover:underline-offset-4">{o.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* A.11 CLOSING */}
      <ClosingCTA
        image={heroImage}
        heading={[`Stay at ${l.name}`, "on your safari"]}
        italicClassName="text-[#F0E2C8]"
        line="We will check availability for your dates and build it into your journey."
        textClassName="text-white/90"
        primary={{ label: "Ask about availability", href: `/contact?lodge=${l.slug}`, className: "btn-light" }}
        whatsapp={{ label: "WhatsApp us", href: waLink(`Hello Safara Africa, I'd like to ask about availability at ${l.name}.`), className: "btn border border-white/80 text-white hover:bg-white hover:text-ink" }}
      />
    </>
  );
}
