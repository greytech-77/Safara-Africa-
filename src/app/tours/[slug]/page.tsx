import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { itineraries, getItinerary, tiersOf, priceFor, type Itinerary } from "@/content/itineraries";
import { isHeldTour } from "@/content/tours";
import { posts, getPost, type Post } from "@/content/journal";
import { site } from "@/content/site";
import { abs, breadcrumbs, ld, publisher } from "@/lib/seo";
import JsonLd from "@/components/journal/JsonLd";
import ItineraryState from "@/components/itinerary/ItineraryState";
import TripQuestions from "@/components/itinerary/TripQuestions";
import { DayPlan } from "@/components/itinerary/TierAndDays";
import { BookingSidebar, MobileBookingBar, PdfBand } from "@/components/itinerary/Booking";
import SectionNav, { type SectionLink } from "@/components/detail/SectionNav";
import { ItineraryHero, Highlights, PriceAndInclusions, JournalLinks, Reviews, SimilarItineraries } from "@/components/itinerary/Sections";
import { ratingFor } from "@/content/trip-ratings";

const SECTIONS: SectionLink[] = [
  { id: "overview", label: "Overview" },
  { id: "days", label: "Day by day" },
  { id: "prices", label: "Price" },
  { id: "faq", label: "Questions" },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return itineraries.map((i) => ({ slug: i.slug }));
}

const fullTitle = (it: Itinerary) => (it.titleAccent ? `${it.title} ${it.titleAccent}` : it.title);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const it = getItinerary((await params).slug);
  if (!it) return {};
  const title = it.seoTitle.includes("Safara") ? it.seoTitle : `${it.seoTitle} | Safara Africa`;
  const url = `/tours/${it.slug}`;
  const image = it.heroImages[0] ? [{ url: it.heroImages[0].src, alt: it.heroImages[0].alt }] : undefined;
  return {
    title: { absolute: title },
    description: it.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: it.metaDescription, siteName: site.name, images: image },
    twitter: { card: "summary_large_image", title, description: it.metaDescription, images: image?.map((i) => i.url) },
  };
}

// Journal articles to link: the itinerary’s own list, else articles that feature this tour or share its theme.
function guidesFor(it: Itinerary): Post[] {
  if (it.journalSlugs?.length) return it.journalSlugs.map(getPost).filter((p): p is Post => !!p);
  const theme: Record<string, string[]> = {
    Kilimanjaro: ["Kilimanjaro"], Trekking: ["Kilimanjaro"], "Safari & Beach": ["Zanzibar", "Safari"], Beach: ["Zanzibar"],
    Honeymoon: ["Zanzibar"], Safari: ["Safari", "Plan & Prices"], "Day trip": ["Plan & Prices"], Zanzibar: ["Zanzibar"], Family: ["Safari"],
  };
  const own = posts.filter((p) => p.relatedTourSlug === it.slug || p.body.some((b) => "tour" in b && b.tour === it.slug));
  const rest = it.country === "Tanzania" ? posts.filter((p) => !own.includes(p) && (theme[it.category] ?? []).includes(p.category)) : [];
  const extra = posts.filter((p) => p.slug === "tanzania-mandatory-travel-insurance" && it.country === "Tanzania");
  return [...own, ...rest, ...extra].filter((p, i, a) => a.indexOf(p) === i).slice(0, 3);
}

export default async function ItineraryPage({ params }: Props) {
  const { slug } = await params;
  if (isHeldTour(slug)) redirect("/tours"); // kept off the site for now, see `publish` in content/site.ts
  const it = getItinerary(slug);
  if (!it) notFound();
  const tiers = tiersOf(it);
  const defaultTier = tiers.find((t) => priceFor(it, t, 2) !== null) ?? tiers[0] ?? "midrange";
  const similar = it.relatedSlugs.map(getItinerary).filter((x): x is Itinerary => !!x).slice(0, 3);
  const guides = guidesFor(it);
  const url = `/tours/${it.slug}`;
  const title = fullTitle(it);

  const prices = it.rates.flatMap((r) => Object.values(r.perPerson));
  const rated = ratingFor(it.slug); // real guest reviews only; no markup without them
  const jsonLd = ld(
    {
      "@type": "TouristTrip",
      "@id": `${abs(url)}#trip`,
      name: title,
      description: it.overview,
      url: abs(url),
      image: it.heroImages.slice(0, 6).map((i) => abs(i.src)),
      touristType: it.category,
      itinerary: {
        "@type": "ItemList",
        numberOfItems: it.route.length,
        itemListElement: it.route.map((r, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "TouristAttraction",
            name: r.place,
            ...(typeof r.lat === "number" ? { geo: { "@type": "GeoCoordinates", latitude: r.lat, longitude: r.lng } } : {}),
          },
        })),
      },
      ...(prices.length
        ? { offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), availability: "https://schema.org/InStock", url: abs(url) } }
        : {}),
      ...(rated ? { aggregateRating: { "@type": "AggregateRating", ratingValue: rated.rating, reviewCount: rated.reviewCount, bestRating: 5, worstRating: 1 } } : {}),
      provider: publisher,
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Itineraries", path: "/tours" }, { name: title, path: url }]),
    { "@type": "FAQPage", mainEntity: it.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  );

  return (
    <ItineraryState it={it} tiers={tiers} defaultTier={defaultTier}>
      <JsonLd data={jsonLd} />
      <ItineraryHero it={it} />
      <SectionNav label={`${title} sections`} links={SECTIONS} />

      {/* Phones: one column, with the booking form straight after the price and what is included.
          Desktop: the form sits in a sticky right-hand column beside both halves of the page. */}
      <div className="mx-auto flex w-[90%] max-w-[1280px] flex-col gap-12 pb-14 pt-9 lg:grid lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-w-0 flex-col gap-12 lg:col-start-1 lg:row-start-1">
          <Highlights it={it} />

          <section id="days" aria-labelledby="days-title" className="scroll-mt-16">
            <DayPlan days={it.dayPlan} />
          </section>

          <PriceAndInclusions it={it} />
        </div>

        <BookingSidebar title={title} />

        <div className="flex min-w-0 flex-col gap-12 lg:col-start-1 lg:row-start-2">
          <PdfBand />
          <Reviews it={it} />

          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16">
            <h2 id="faq-title" className="mb-3 font-serif text-[30px] font-medium leading-tight text-ink md:text-[36px]">Questions about this trip</h2>
            <TripQuestions faqs={it.faqs} title={title} />
          </section>

          <JournalLinks posts={guides} />
        </div>
      </div>

      <SimilarItineraries base={it} trips={similar} />
      <MobileBookingBar />
    </ItineraryState>
  );
}
