import type { Metadata } from "next";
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
const DESCRIPTION = "Honest guides to Tanzania safari costs, seasons, Kilimanjaro routes, Zanzibar and entry rules, written by our Arusha guides and updated every season.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/journal", types: { "application/rss+xml": "/journal/rss.xml" } },
  openGraph: { type: "website", url: "/journal", title: TITLE, description: DESCRIPTION, siteName: site.name, images: [{ url: "/journal/og-image", width: 1200, height: 630, alt: "The Safara Journal" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/journal/og-image"] },
};

const wrap = "mx-auto max-w-[1280px]";
const QUICK = [
  { q: "Best time to visit?", a: "June–October for dry-season game; Jan–Feb for calving in Ndutu.", slug: "best-time-to-visit-tanzania" },
  { q: "How many days?", a: "5–7 days covers the northern circuit; add 3–4 for Zanzibar.", slug: "how-many-days-serengeti-safari" },
  { q: "Do I need insurance?", a: "Yes. A $44 government policy has been mandatory since 1 Oct 2026.", slug: "tanzania-mandatory-travel-insurance" },
  { q: "What does it cost?", a: "From [YOUR PRICE] per person per day, park fees included.", slug: "tanzania-safari-cost" },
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
      <section className="bg-[#5C3F26] px-[5%] pb-[72px] pt-[165px] text-white">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-12`}>
          <div className="min-w-0 flex-[1_1_560px]">
            <p className="mb-3.5 text-[12px] tracking-[0.22em] text-[#c99a5b]">THE SAFARA JOURNAL</p>
            <h1 className="m-0 font-serif text-[44px] font-medium leading-[1.02] sm:text-[56px] lg:text-[72px]">
              Tanzania, answered <em className="not-italic text-[#c99a5b]">by the people who guide it</em>
            </h1>
            <p className="mt-5 max-w-[560px] text-[16px] leading-[1.7] text-[#c3cad4]">
              Honest guides to safari costs, seasons, Kilimanjaro routes and Zanzibar, written by our Arusha guides and updated every season.
            </p>
          </div>
          <JournalSearch popular={[{ label: "Best time to visit", query: "best time" }, { label: "Safari cost", query: "safari cost" }, { label: "Travel insurance 2026", query: "insurance" }]} />
        </div>
      </section>

      {/* QUICK ANSWERS */}
      <section aria-labelledby="quick" className="border-b border-[#e6dfd3] bg-[#F1EADF] px-[5%] py-10">
        <div className={wrap}>
          <h2 id="quick" className="mb-[18px] text-[12px] font-normal tracking-[0.2em] text-[#8A6532]">QUICK ANSWERS · MOST-ASKED QUESTIONS</h2>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
            {QUICK.map((q) => (
              <li key={q.q}>
                <Link href={`/journal/${q.slug}`} className="group flex h-full flex-col gap-2 border border-[#e6dfd3] bg-white p-5 text-ink transition-colors hover:border-[#cfc6b8]">
                  <span className="font-serif text-[22px] font-medium leading-[1.2]">{q.q}</span>
                  <span className="text-[13px] leading-relaxed text-[#6b665e]">{q.a}</span>
                  <span className="mt-auto text-[12px] font-semibold text-[#8A6532] group-hover:underline group-hover:underline-offset-4">Read the full guide →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FEATURED + TRENDING */}
      <section aria-label="Featured and trending" className="px-[5%] pb-6 pt-[72px]">
        <div className={`${wrap} flex flex-wrap gap-10`}>
          <Link href={`/journal/${featured.slug}`} className="group flex min-w-0 flex-[999_1_640px] flex-col gap-[18px] text-ink">
            <div className="relative h-[280px] overflow-hidden bg-[#b9a27a] sm:h-[440px]">
              <Image src={featured.heroImage.src} alt={featured.heroImage.alt} fill priority quality={85} sizes="(min-width:1280px) 820px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute bottom-5 left-5 bg-ink px-3 py-2 text-[11px] tracking-[0.16em] text-white">EDITOR&apos;S PICK · UPDATED {fmtMonth(featured.updatedAt)}</span>
            </div>
            <p className="text-[12px] tracking-[0.16em] text-[#8A6532]">{featured.category.toUpperCase()} · {featured.readingTime} MIN READ</p>
            <h2 className="font-serif text-[34px] font-medium leading-[1.08] transition-colors group-hover:text-[#8A6532] md:text-[46px]">{featured.fullTitle}</h2>
            <p className="max-w-[720px] text-[15px] leading-[1.7] text-[#4a4f57]">{featured.excerpt}</p>
          </Link>
          <div className="flex flex-[1_1_340px] flex-col gap-7">
            <h2 className="border-b border-[#e6dfd3] pb-3 text-[12px] font-normal tracking-[0.2em] text-[#8A6532]">TRENDING THIS MONTH</h2>
            <ol className="flex flex-col gap-7">
              {trending.map((t, i) => (
                <li key={t.slug}>
                  <Link href={`/journal/${t.slug}`} className="group flex items-start gap-4 text-ink">
                    <span aria-hidden className="w-8 text-[32px] font-light leading-[0.9] text-[#8A6532]">{i + 1}</span>
                    <span className="flex flex-col gap-1.5">
                      <span className="font-serif text-[22px] font-medium leading-[1.2] transition-colors group-hover:text-[#8A6532]">{t.fullTitle}</span>
                      <span className="text-[12px] text-[#6b665e]">{t.category} · {t.readingTime} min</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* BROWSE BY TOPIC */}
      <section id="browse" aria-label="All articles" className="scroll-mt-28 px-[5%] pb-[72px] pt-12">
        <div className={wrap}>
          <PostGrid cards={posts.map(toCard)} topics={[...topics]} />
        </div>
      </section>

      {/* LEAD MAGNET */}
      <section id="plan" aria-labelledby="planner-title" className="bg-[#5C3F26] px-[5%] py-[72px] text-white">
        <div className={`${wrap} flex flex-wrap items-center gap-12`}>
          <div className="flex h-[320px] flex-[1_1_360px] flex-col items-center justify-center gap-3 bg-[#444444] text-center">
            {/* PLACEHOLDER: replace with the planner PDF cover image */}
            <span className="font-serif text-[30px] text-white">The Tanzania Safari Planner</span>
            <span className="text-[12px] tracking-[0.14em] text-[#c3cad4]">[PLANNER PDF COVER]</span>
          </div>
          <div className="min-w-0 flex-[999_1_520px]">
            <p className="mb-3 text-[12px] tracking-[0.2em] text-[#c99a5b]">FREE 2027 PLANNER</p>
            <h2 id="planner-title" className="mb-4 font-serif text-[36px] font-medium leading-[1.05] md:text-[48px]">
              The Tanzania Safari Planner: <em className="not-italic">seasons, costs and sample routes</em>
            </h2>
            <p className="mb-6 text-[15px] leading-[1.7] text-[#c3cad4]">
              Migration calendar, park-fee breakdown, entry rules (visa and the new mandatory insurance), packing list and three sample itineraries. Sent to your inbox.
            </p>
            <PlannerForm />
            <p className="mt-3 text-[12px] text-[#c3cad4]">No spam. One planning email a month; unsubscribe anytime.</p>
          </div>
        </div>
      </section>

      {/* TRIP MATCH + TRUST */}
      <section className="bg-[#F1EADF] px-[5%] py-[72px]">
        <div className={`${wrap} flex flex-wrap gap-10`}>
          <div className="min-w-0 flex-[999_1_560px] border border-[#e6dfd3] bg-white p-6 sm:p-10">
            <p className="mb-2.5 text-[12px] tracking-[0.2em] text-[#8A6532]">60-SECOND TRIP MATCH</p>
            <h2 className="mb-6 font-serif text-[30px] font-medium leading-tight md:text-[38px]">What kind of Tanzania trip suits you?</h2>
            <TripMatch />
          </div>
          <div className="flex flex-[1_1_320px] flex-col justify-center gap-5">
            <h2 className="font-serif text-[30px] font-medium leading-tight">Why travellers trust our advice</h2>
            <p className="text-[14px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">Written in Arusha</strong> by guides who drive these parks every week, not by a content agency.</p>
            <p className="text-[14px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">Licensed &amp; TATO member</strong> · [LICENCE NO.]</p>
            <p className="text-[14px] leading-[1.7] text-[#4a4f57]"><strong className="text-ink">[RATING] on Tripadvisor</strong> from [N] reviews</p>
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
