import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import LodgeHero from "@/components/lodge/LodgeHero";
import SectionTabs, { type SectionTab } from "@/components/lodge/SectionTabs";
import LodgeIntro from "@/components/lodge/LodgeIntro";
import LodgeGallery from "@/components/lodge/LodgeGallery";
import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import AvailabilityBanner from "@/components/lodge/AvailabilityBanner";
import { tripsForTours } from "@/content/trip-cards";
import { lodges, getLodge, isHeldLodge, lodgePhotos } from "@/content/lodges";
import { glimpsePhotos, lodgeDestination, lodgeTours } from "@/content/lodge-pages";
import { byPrice } from "@/content/tours";

export function generateStaticParams() { return lodges.map((l) => ({ slug: l.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = getLodge((await params).slug);
  return l ? { title: l.name, description: l.summary ?? `${l.name}, ${l.area}, ${l.country}`, alternates: { canonical: `/lodges/${l.slug}` } } : {};
}

const SITE = "https://www.safaraafrica.com";
const abs = (src: string) => (src.startsWith("/") ? SITE + encodeURI(src) : src);

// One template for every lodge: hero, section bar, intro, photos, trips, availability.
// A section with no data is left out, and so is its link in the bar.
export default async function LodgePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isHeldLodge(slug)) redirect("/lodges"); // a lodge in a country we do not sell yet
  const l = getLodge(slug);
  if (!l) notFound();

  const dest = lodgeDestination(l);
  const photos = lodgePhotos(l);
  const first = photos[0];
  const last = photos[photos.length - 1];
  const trips = tripsForTours(lodgeTours(l).sort(byPrice));
  const about = l.about?.length ? l.about : l.body;

  const glimpse = glimpsePhotos(l);
  const showPhotos = glimpse.length > 0;

  const tabs: SectionTab[] = [
    { id: "lodge", label: "The lodge" },
    ...(showPhotos ? [{ id: "photos", label: "Glimpse" }] : []),
    ...(trips.length ? [{ id: "trips", label: "Trips" }] : []),
    { id: "ask", label: "Availability" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: l.name,
    description: l.summary,
    url: `${SITE}/lodges/${l.slug}`,
    image: photos.slice(0, 6).map((p) => abs(p.image)),
    address: { "@type": "PostalAddress", addressLocality: l.area, addressCountry: l.country },
    ...(dest ? { containedInPlace: { "@type": "TouristDestination", name: dest.name, url: `${SITE}/destinations/${dest.slug}` } } : {}),
    ...(l.amenities?.length ? { amenityFeature: l.amenities.map((a) => ({ "@type": "LocationFeatureSpecification", name: a, value: true })) } : {}),
  };

  return (
    <div className="bg-linen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <LodgeHero image={first.image} alt={first.alt} script={l.heroScript || l.name} serif={l.heroScript ? l.heroSerif : undefined} />
      <SectionTabs name={l.name} tabs={tabs} />

      <LodgeIntro name={l.name} tagline={l.tagline ?? l.summary} paragraphs={about} />
      {showPhotos && <LodgeGallery name={l.name} photos={glimpse} />}

      {trips.length > 0 && (
        <section id="trips" aria-labelledby="trips-title" className="px-[6%] pb-24">
          <div className="mx-auto max-w-[1200px]">
            <h2 id="trips-title" className="text-center font-serif text-[34px] font-medium leading-[1.15] text-ink md:text-[40px]">
              Trips that <em className="italic text-gold-dark">stay here</em>
            </h2>
            {/* columns as on /tours; one or two trips sit centred under the heading */}
            <ul className="mx-auto mt-12 flex max-w-[1040px] flex-wrap justify-center gap-6">
              {trips.map((c) => <li key={c.slug} className="flex w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"><ItineraryCardView c={c} /></li>)}
            </ul>
          </div>
        </section>
      )}

      <AvailabilityBanner name={l.name} image={last.image} alt={last.alt} href={`/contact?lodge=${l.slug}`} />
    </div>
  );
}
