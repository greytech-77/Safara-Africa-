import type { Metadata } from "next";
import { Arrow } from "@/components/Arrow";
import TripsBand from "@/components/TripsBand";
import { popularTrips } from "@/content/trip-cards";
import Image from "next/image";
import Link from "next/link";
import { posts, CATEGORIES, toCard, fmtMonth } from "@/content/journal";
import { site } from "@/content/site";
import { abs, breadcrumbs, ld, publisher } from "@/lib/seo";
import JournalSearch from "@/components/journal/JournalSearch";
import PostGrid from "@/components/journal/PostGrid";
import { PlannerForm } from "@/components/journal/LeadForm";
import TripMatch from "@/components/journal/TripMatch";
import WhatsAppLink from "@/components/journal/WhatsAppLink";
import JsonLd from "@/components/journal/JsonLd";

const TITLE = "Tanzania safari guides & travel advice | Safara Journal";
const DESCRIPTION = "Plain guides to Tanzania safari costs, seasons, Kilimanjaro routes, Zanzibar and entry rules, written by a Tanzanian safari company.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/journal", types: { "application/rss+xml": "/journal/rss.xml" } },
  openGraph: { type: "website", url: "/journal", title: TITLE, description: DESCRIPTION, siteName: site.name, images: [{ url: "/journal/og-image", width: 1200, height: 630, alt: "The Safara Journal" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/journal/og-image"] },
};

const wrap = "mx-auto max-w-[1280px]";
const QUICK = [
  { q: "Best time to visit?", a: "June-October for dry-season game; Jan-Feb for calving in Ndutu.", slug: "best-time-to-visit-tanzania" },
  { q: "How many days?", a: "5-7 days covers the northern circuit; add 3-4 for Zanzibar.", slug: "how-many-days-serengeti-safari" },
  { q: "Do I need insurance?", a: "Yes. A $44 government policy has been mandatory since 1 Oct 2026.", slug: "tanzania-mandatory-travel-insurance" },
  { q: "What does it cost?", a: "Park fees, your camps, and a private vehicle and guide make up most of it.", slug: "tanzania-safari-cost" },
];

export default function JournalPage() {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const trending = posts.filter((p) => p.trending).slice(0, 4);
  const topics = CATEGORIES.filter((c) => posts.some((p) => p.category === c));

  const jsonLd = ld(
    {
      "@type": "Blog",
      "@id": `${abs("/journal")}#blog`,
      name: "The Safara Journal",
      description: DESCRIPTION,
      url: abs("/journal"),
      publisher,
      blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.fullTitle.slice(0, 110), url: abs(`/journal/${p.slug}`), datePublished: p.publishedAt, dateModified: p.updatedAt, image: abs(p.heroImage.src) })),
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* HERO */}
      <section className="bg-[#5C3F26] px-[5%] pb-14 pt-14 text-white">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-12`}>
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="mb-3.5 text-[13px] tracking-[0.12em] text-[#FDFCFA]">THE SAFARA JOURNAL</p>
            <h1 className="m-0 hero-title">
              Tanzania, answered <em className="font-normal italic">by people who live here</em>
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#c3cad4]">
              Plain guides to safari costs, seasons, Kilimanjaro routes and Zanzibar. Each article shows the date it was last checked.
            </p>
          </div>
          <JournalSearch popular={[{ label: "Best time to visit", query: "best time" }, { label: "Safari cost", query: "safari cost" }, { label: "Travel insurance 2026", query: "insurance" }]} />
        </div>
      </section>

      {/* QUICK ANSWERS */}
      <section aria-labelledby="quick" className="border-y border-line bg-linen px-[5%] py-10">
        <div className={wrap}>
          <h2 id="quick" className="mb-[18px] text-[13px] font-normal tracking-[0.12em] text-gold-dark">QUICK ANSWERS · MOST-ASKED QUESTIONS</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
            {QUICK.map((q) => (
              <li key={q.q}>
                <Link href={`/journal/${q.slug}`} className="group flex h-full flex-col gap-2 border border-[#E7E4DF] bg-white p-5 text-ink transition-colors hover:border-[#CFCBC4]">
                  <span className="font-serif text-[22px] font-medium leading-[1.2]">{q.q}</span>
                  <span className="text-[13px] leading-relaxed text-[#6b665e]">{q.a}</span>
                  <span className="mt-auto text-[13px] font-semibold text-gold-dark group-hover:underline group-hover:underline-offset-4">Read the full guide <Arrow className="ms-1" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <TripsBand tone="linen" title="Popular trips" italic="and prices" cards={popularTrips(8)} />

      {/* FEATURED + TRENDING */}
      <section aria-label="Featured and trending" className="px-[5%] pb-6 pt-[48px]">
        <div className={`${wrap} flex flex-wrap gap-10`}>
          <Link href={`/journal/${featured.slug}`} className="group flex min-w-0 flex-[999_1_640px] flex-col gap-[18px] text-ink">
            <div className="relative h-[280px] overflow-hidden bg-[#b9a27a] sm:h-[440px]">
              <Image src={featured.heroImage.src} alt={featured.heroImage.alt} fill priority quality={85} sizes="(min-width:1280px) 820px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute bottom-5 left-5 bg-ink px-3 py-2 text-[13px] tracking-[0.16em] text-white">EDITOR&apos;S PICK · UPDATED {fmtMonth(featured.updatedAt)}</span>
            </div>
            <p className="text-[13px] tracking-[0.16em] text-gold-dark">{featured.category.toUpperCase()} · {featured.readingTime} MIN READ</p>
            <h2 className="font-serif text-[34px] font-medium leading-[1.08] transition-colors group-hover:text-gold-dark md:text-[46px]">{featured.fullTitle}</h2>
            <p className="max-w-[720px] text-[15px] leading-[1.7] text-[#4a4f57]">{featured.excerpt}</p>
          </Link>
          <div className="flex flex-[1_1_340px] flex-col gap-7">
            <h2 className="border-b border-[#E7E4DF] pb-3 text-[13px] font-normal tracking-[0.12em] text-gold-dark">TRENDING THIS MONTH</h2>
            <ol className="flex flex-col gap-7">
              {trending.map((t, i) => (
                <li key={t.slug}>
                  <Link href={`/journal/${t.slug}`} className="group flex items-start gap-4 text-ink">
                    <span aria-hidden className="w-8 text-[32px] font-light leading-[0.9] text-gold-dark">{i + 1}</span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-serif text-[22px] font-medium leading-[1.2] transition-colors group-hover:text-gold-dark">{t.fullTitle}</span>
                      <span className="text-[13px] text-[#6b665e]">{t.category} · {t.readingTime} min</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* BROWSE BY TOPIC */}
      <section id="browse" aria-label="All articles" className="scroll-mt-28 px-[5%] pb-[48px] pt-12">
        <div className={wrap}>
          <PostGrid cards={posts.map(toCard)} topics={[...topics]} />
        </div>
      </section>

      {/* ASK A PLANNER */}
      <section id="plan" aria-labelledby="planner-title" className="bg-[#5C3F26] px-[5%] py-[48px] text-white">
        <div className={`${wrap} flex flex-wrap items-center gap-12`}>
          <div className="relative h-[320px] flex-[1_1_360px] overflow-hidden">
            <Image src="/images/journal/how-many-days-serengeti-safari.jpg" alt="Safari tents among acacia trees on the Serengeti plains" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
          </div>
          <div className="min-w-0 flex-[999_1_520px]">
            <p className="mb-3 text-[13px] tracking-[0.12em] text-[#FDFCFA]">ASK A PLANNER</p>
            <h2 id="planner-title" className="mb-4 font-serif text-[36px] font-medium leading-[1.05] md:text-[48px]">
              Not found your answer? Ask us.
            </h2>
            <p className="mb-6 text-[15px] leading-[1.7] text-[#c3cad4]">
              Tell us your month and what you are unsure about. We answer by email within one working day, whether or not you travel with us.
            </p>
            <PlannerForm />
            <p className="mt-3 text-[13px] text-[#c3cad4]">We use your email only to answer you.</p>
          </div>
        </div>
      </section>

      {/* TRIP MATCH + TRUST */}
      <section className="border-y border-line bg-linen px-[5%] py-[48px]">
        <div className={`${wrap} flex flex-wrap gap-10`}>
          <div className="min-w-0 flex-[999_1_560px] border border-[#E7E4DF] bg-white p-6 sm:p-10">
            <p className="mb-2.5 text-[13px] tracking-[0.12em] text-gold-dark">60-SECOND TRIP MATCH</p>
            <h2 className="mb-6 font-serif text-[30px] font-medium leading-tight md:text-[38px]">What kind of Tanzania trip suits you?</h2>
            <TripMatch />
          </div>
          <div className="flex flex-[1_1_320px] flex-col justify-center gap-5">
            <h2 className="font-serif text-[30px] font-medium leading-tight">How we write these guides</h2>
            <p className="text-[16px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">Written in Tanzania,</strong> by the team that plans the trips.</p>
            <p className="text-[16px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">Dated.</strong> Rules and fees change, so each guide shows when it was last updated and points you to the official source.</p>
            <p className="text-[16px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">Plain about what we do not know.</strong> When a figure is not confirmed, we say so and do not guess.</p>
            {site.licenceNumber && <p className="text-[16px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">TALA licence</strong> {site.licenceNumber}</p>}
            <WhatsAppLink pageTitle="The Safara Journal" page="journal" className="flex min-h-[48px] w-fit items-center gap-2.5 border border-line-strong px-5 py-3.5 text-[14px] text-ink transition-colors hover:border-ink">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" /></svg>
              Ask a guide on WhatsApp
            </WhatsAppLink>
          </div>
        </div>
      </section>
    </>
  );
}
