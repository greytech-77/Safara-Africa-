import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { itineraries, getItinerary, tiersOf, toItineraryCard, priceFor, type Itinerary } from "@/content/itineraries";
import { posts, getPost, type Post } from "@/content/journal";
import { site } from "@/content/site";
import { abs, breadcrumbs, ld, publisher } from "@/lib/seo";
import JsonLd from "@/components/journal/JsonLd";
import FaqAccordion from "@/components/journal/FaqAccordion";
import ItineraryState from "@/components/itinerary/ItineraryState";
import { TierSwitch, DayPlan } from "@/components/itinerary/TierAndDays";
import { BookingSidebar, MobileBookingBar, PdfBand } from "@/components/itinerary/Booking";
import { ItineraryHero, Highlights, PriceTable, Inclusions, JournalLinks, SimilarItineraries } from "@/components/itinerary/Sections";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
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

// Journal articles to link: the itinerary's own list, else articles that feature this tour or share its theme.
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
  const it = getItinerary((await params).slug);
  if (!it) notFound();
  const tiers = tiersOf(it);
  const defaultTier = tiers.find((t) => priceFor(it, t, 2) !== null) ?? (tiers.includes("luxury") && tiers.length > 1 ? "luxury" : tiers[0] ?? "midrange");
  const similar = it.relatedSlugs.map(getItinerary).filter((x): x is Itinerary => !!x).slice(0, 3).map(toItineraryCard);
  const guides = guidesFor(it);
  const url = `/tours/${it.slug}`;
  const title = fullTitle(it);

  const prices = it.rates.flatMap((r) => Object.values(r.perPerson));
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
      ...(prices.length && !it.placeholderPrices
        ? { offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: Math.min(...prices), highPrice: Math.max(...prices), availability: "https://schema.org/InStock", url: abs(url) } }
        : {}),
      provider: publisher,
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Itineraries", path: "/tours" }, { name: title, path: url }]),
    { "@type": "FAQPage", mainEntity: it.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  );

  return (
    <ItineraryState it={it} tiers={tiers} defaultTier={defaultTier}>
      <JsonLd data={jsonLd} />
      {/* space under the fixed (white) header */}
      <div aria-hidden className="h-[101px] bg-white" />

      <ItineraryHero it={it} />
      {/* one hero photo under the title */}
      {it.heroImages[0] && (
        <div className="relative mx-auto h-[280px] w-[90%] max-w-[1280px] overflow-hidden bg-[#e6dfd3] sm:h-[420px] lg:h-[520px]">
          <Image src={it.heroImages[0].src} alt={it.heroImages[0].alt} fill priority quality={90} sizes="(min-width:1280px) 1280px, 90vw" className="object-cover" />
        </div>
      )}

      <div className="mx-auto flex w-[90%] max-w-[1280px] flex-wrap items-start gap-14 pb-16 pt-12">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-14">
          <Highlights it={it} />

          <section id="days" aria-labelledby="days-title" className="scroll-mt-44">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
              <h2 id="days-title" className="font-serif text-[32px] font-medium leading-tight text-ink md:text-[38px]">Day by day</h2>
              <TierSwitch />
            </div>
            <DayPlan days={it.dayPlan} />
          </section>

          <PriceTable it={it} />
          <Inclusions it={it} />
          <PdfBand />

          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-44">
            <h2 id="faq-title" className="mb-2 font-serif text-[32px] font-medium leading-tight text-ink md:text-[38px]">Questions about this trip</h2>
            <FaqAccordion faqs={it.faqs} id={`faq-${it.slug}`} />
          </section>

          <JournalLinks posts={guides} />
        </div>

        <BookingSidebar title={title} />
      </div>

      <SimilarItineraries cards={similar} />
      <MobileBookingBar />
    </ItineraryState>
  );
}
