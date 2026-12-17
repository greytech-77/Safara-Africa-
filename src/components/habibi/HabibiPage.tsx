// Habibi in Serengeti: the whole page, in English or Arabic. Content lives in src/content/habibi.ts.
// Layout uses logical properties (ms-/me-/ps-/pe-/start-/end-/text-start), so it mirrors in Arabic by itself.
import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import SectionHeading from "@/components/home/SectionHeading";
import StyleIntro from "@/components/style/StyleIntro";
import { lodges, lodgeImg } from "@/content/lodges";
import { site } from "@/content/site";
import { teamMembers } from "@/content/team";
import { abs } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import { localePath, type Locale } from "@/i18n/config";
import { HABIBI, flights, habibiReview, packageUsd, packages, pick } from "@/content/habibi";
import HabibiPackages, { type PackageView } from "./HabibiPackages";
import HabibiFaq from "./HabibiFaq";
import HabibiEnquiry from "./HabibiEnquiry";
import GuideCard from "./GuideCard";

const pad = "px-[6%] py-[48px] lg:py-[64px]";
const inner = "mx-auto w-full max-w-[1240px]";
const amiri = "font-[family-name:var(--font-amiri)]";

export default function HabibiPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const L = <T extends { en: string; ar: string }>(t: T) => pick(t, locale);
  const body = ar ? "text-[18px] leading-[2]" : "text-[17px] leading-[1.8]";
  const eyebrow = ar ? "text-[15px] text-gold-dark" : "text-[13px] uppercase tracking-[0.16em] text-gold-dark";
  const wa = waLink(HABIBI.whatsappHello); // null until a WhatsApp number is set; the buttons are then hidden
  const pageUrl = abs(localePath(locale, "/habibi-in-serengeti"));

  // what the client component needs: the package text plus its USD price (from the tours data), or null
  const views: PackageView[] = packages.map((p) => ({
    id: p.id, days: p.days, image: p.image, imageAlt: p.imageAlt, tag: p.tag, title: p.title, route: p.route,
    plan: p.plan, faith: p.faith, included: p.included, bestMonths: p.bestMonths, usd: packageUsd(p) ?? null,
  }));
  // Arabic-speaking guides come from the team page data, so their details are entered once
  const guides = teamMembers.flatMap((m) => (m.arabicSpeaking && m.habibi ? [{ ...m.habibi, nameEn: m.name, photo: m.photo, years: new Date().getFullYear() - (m.since ?? new Date().getFullYear()) }] : []));
  const checkedLodges = lodges.filter((l) => l.habibi?.confirmed).slice(0, 3);
  const faqs = HABIBI.faq.items.map((f) => ({ q: L(f.q), a: L(f.a) }));

  const jsonLd = [
    ...views.map((p) => ({
      "@context": "https://schema.org",
      "@type": "TouristTrip",
      name: L(p.title),
      description: L(p.faith),
      url: `${pageUrl}#${p.id}`,
      inLanguage: locale,
      itinerary: { "@type": "ItemList", itemListElement: p.plan.map((d, i) => ({ "@type": "ListItem", position: i + 1, name: `${L(d.when)}: ${L(d.title)}` })) },
      provider: { "@type": "TravelAgency", name: site.name, url: abs("/") },
      ...(p.usd ? { offers: { "@type": "Offer", price: p.usd, priceCurrency: "USD", url: `${pageUrl}#${p.id}` } } : {}),
    })),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <div className="bg-linen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* 1. HERO */}
      <section className="relative isolate flex min-h-[calc(100svh-101px)] flex-col overflow-hidden bg-ebony text-white">
        {/* phones and tablets: the face on top, the words under it; computers: the words on the left, the face on the right */}
        <div className="absolute inset-x-0 top-0 -z-20 h-[330px] sm:h-[66%] lg:h-full">
          <Image src={HABIBI.hero.image} alt={L(HABIBI.hero.alt)} fill priority quality={85} sizes="(min-width:1024px) 100vw, 180vw" className="object-cover object-[90%_50%] sm:object-[80%_50%] lg:object-[50%_38%]" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(43,38,32,0)_50%,rgba(43,38,32,0.7)_78%,#2b2620_100%)] lg:hidden" />
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block lg:bg-[linear-gradient(to_right,rgba(20,16,12,0.72)_0%,rgba(20,16,12,0.5)_35%,rgba(20,16,12,0)_62%)]" />
        <div className="mx-auto flex w-full max-w-[1410px] flex-1 flex-col items-center justify-end px-[6%] pb-6 pt-[262px] text-center sm:pb-8 sm:pt-10 lg:items-start lg:justify-center lg:text-start [text-shadow:0_2px_16px_rgba(0,0,0,0.3)]">
          {ar ? (
            <>
              <h1 className={`${amiri} text-[clamp(52px,8vw,120px)] font-bold leading-[1.25]`}>{HABIBI.markAr}</h1>
              <p lang="en" dir="ltr" className="mt-1 font-[family-name:var(--font-display)] text-[clamp(26px,3vw,40px)] italic text-[#E4D3B4]">{HABIBI.markEn}</p>
            </>
          ) : (
            <>
              <p lang="ar" dir="rtl" className={`${amiri} text-[clamp(28px,2.6vw,38px)] font-bold leading-[1.3] text-[#E4D3B4]`}>{HABIBI.markAr}</p>
              <h1 className="mt-2 leading-none">
                <span className="block font-serif text-[clamp(60px,6.4vw,92px)] font-normal italic leading-[0.95]">Habibi</span>
                <span className="mt-3 block ps-[0.5em] font-sans lg:ps-[0.2em] text-[clamp(13px,1.2vw,17px)] font-normal uppercase tracking-[0.5em]">in Serengeti</span>
              </h1>
            </>
          )}
          <p className="mt-5 max-w-[760px] font-serif text-[21px] italic leading-[1.35] md:text-[26px]">{L(HABIBI.hero.tagline)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#enquire" className="btn-light">{L(HABIBI.hero.plan)}</a>
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">{L(HABIBI.hero.whatsapp)}</a>}
          </div>
        </div>
        {/* trust strip */}
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 bg-black/45 px-[6%] py-4 text-[14px] text-white/95 backdrop-blur-[2px]">
          {HABIBI.hero.trust.map((x, i) => (
            <li key={x.en} className="flex items-center gap-6">
              {i > 0 && <span aria-hidden className="hidden text-[#E4D3B4] sm:inline">·</span>}
              {L(x)}
            </li>
          ))}
        </ul>
      </section>

      {/* 2. INTRODUCTION (same design as the travel style pages; the packages follow straight after) */}
      <StyleIntro script={L(HABIBI.intro.script)} line={L(HABIBI.intro.line)} text={L(HABIBI.intro.text)} />

      {/* 3. MEET YOUR GUIDES (real, confirmed guides only; hidden while there are none) */}
      {guides.length > 0 && (
        <section aria-labelledby="guides-title" className={pad}>
          <div className={inner}>
            <p className={eyebrow}>{L(HABIBI.guides.label)}</p>
            <SectionHeading id="guides-title" title={L(HABIBI.guides.title)} italic={L(HABIBI.guides.italic)} className="mt-4" />
            <p className={`mt-5 max-w-[640px] text-body ${body}`}>{L(HABIBI.guides.line)}</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => <GuideCard key={g.nameEn} guide={g} locale={locale} />)}
            </ul>
          </div>
        </section>
      )}

      {/* 4. THE HABIBI PACKAGES */}
      <section id="packages" aria-labelledby="packages-title" className={`bg-linen ${pad}`}>
        <div className={inner}>
          <HabibiPackages
            items={views}
            locale={locale}
            heading={
              <div>
                {!ar && <p lang="ar" dir="rtl" className={`${amiri} text-left text-[24px] font-bold text-gold-dark`}>{HABIBI.packages.labelAr}</p>}
                <SectionHeading id="packages-title" title={L(HABIBI.packages.title)} italic={L(HABIBI.packages.italic)} className="mt-2" />
              </div>
            }
          />
        </div>
      </section>

      {/* 5. A DAY BUILT AROUND THE FIVE PRAYERS */}
      <section aria-labelledby="prayers-title" className={`border-t border-line ${pad}`}>
        <div className={`${inner} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <p className={eyebrow}>{L(HABIBI.prayers.label)}</p>
            <SectionHeading id="prayers-title" title={L(HABIBI.prayers.title)} italic={L(HABIBI.prayers.italic)} className="mt-4" />
            <p className={`mt-6 text-body ${body}`}>{L(HABIBI.prayers.text)}</p>
            <div className="relative mt-8 h-[300px] overflow-hidden rounded-[4px] md:h-[380px]">
              <Image src={HABIBI.prayers.image} alt={L(HABIBI.prayers.imageAlt)} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ol className="relative self-center border-s border-line-strong ps-8">
            {HABIBI.prayers.steps.map((s, i) => (
              <li key={i} className="relative pb-9 last:pb-0">
                <span aria-hidden className={`absolute -start-[39px] top-1.5 size-[13px] rounded-full ring-4 ring-linen ${s.kind === "prayer" ? "bg-olive" : "bg-gold-dark"}`} />
                <p className="text-[14px] text-stone">{L(s.time)}</p>
                {!ar && s.prayer && <p lang="ar" dir="rtl" className={`${amiri} mt-0.5 text-left text-[24px] font-bold leading-[1.4] text-ink`}>{s.prayer}</p>}
                <p className={`mt-1 font-serif text-[22px] leading-snug text-ink ${ar ? "font-bold" : "font-medium"}`}>{L(s.line)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. FROM THE GULF TO THE SERENGETI */}
      <section aria-labelledby="gulf-title" className={`border-y border-line bg-linen ${pad}`}>
        <div className={`${inner} grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20`}>
          <div>
            <SectionHeading id="gulf-title" title={L(HABIBI.gulf.title)} italic={L(HABIBI.gulf.italic)} />
            <p className={`mt-6 text-body ${body}`}>{L(HABIBI.gulf.text)}</p>
            <p className={`mt-4 text-body ${body}`}>{L(HABIBI.gulf.visa)}</p>
          </div>
          <div>
            <p className={eyebrow}>{L(HABIBI.gulf.routesLabel)}</p>
            <ul className="mt-4 divide-y divide-line-strong border-y border-line-strong">
              {flights.map((f, i) => (
                <li key={i} className="grid gap-1 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                  <span className="font-serif text-[22px] font-medium text-ink">
                    {L(f.from)} <Arrow left={ar} className="text-gold-dark" /><span className="sr-only">{ar ? " إلى " : " to "}</span> {L(f.to)}
                  </span>
                  <span className="text-[15px] text-stone">{L(f.airline)}{f.duration ? ` · ${L(f.duration)}` : ""}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] text-stone">{L(HABIBI.gulf.note)}</p>
          </div>
        </div>
      </section>

      {/* 7. LODGES WE HAVE CHECKED FOR YOU (only lodges that confirmed in writing; hidden while there are none) */}
      {checkedLodges.length > 0 && (
        <section aria-labelledby="lodges-title" className={pad}>
          <div className={inner}>
            <SectionHeading id="lodges-title" title={L(HABIBI.lodges.title)} italic={L(HABIBI.lodges.italic)} />
            <p className={`mt-5 max-w-[640px] text-body ${body}`}>{L(HABIBI.lodges.line)}</p>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {checkedLodges.map((l) => (
                <li key={l.slug}>
                  <a href={`/lodges/${l.slug}`} className="group block">
                    <span className="relative block h-[360px] overflow-hidden rounded-[4px]">
                      <Image src={lodgeImg(l.image, 900)} alt={l.name} fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                    </span>
                    <span className="mt-4 block text-[13px] text-gold-dark">{l.area}</span>
                    <span lang="en" className="mt-1 block font-serif text-[26px] font-medium text-ink">{l.name}</span>
                    <span className="mt-1 block text-[15px] text-stone">{l.habibi!.features.map((f) => f[locale]).join(" · ")}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* 8. ZANZIBAR, A FAMILIAR WELCOME (teal band) */}
      <section aria-labelledby="zanzibar-title" className="bg-[#3F5F62] text-linen">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[460px]">
            <Image src={HABIBI.zanzibar.image} alt={L(HABIBI.zanzibar.imageAlt)} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-[6%] py-[48px] lg:px-[8%] lg:py-[64px]">
            {!ar && <p lang="ar" dir="rtl" className={`${amiri} text-left text-[30px] font-bold text-[#E4D3B4]`}>زنجبار</p>}
            <SectionHeading id="zanzibar-title" title={L(HABIBI.zanzibar.title)} italic={L(HABIBI.zanzibar.italic)} light className="mt-2" />
            {HABIBI.zanzibar.text.map((p, i) => <p key={i} className={`mt-6 text-linen/90 ${body}`}>{L(p)}</p>)}
          </div>
        </div>
      </section>

      {/* 9. REVIEW (real reviews only; hidden until there is one) + QUESTIONS FAMILIES ASK */}
      <section aria-labelledby="faq-title" className={pad}>
        <div className={`${inner} grid gap-12 ${habibiReview ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16" : ""}`}>
          {habibiReview && (
            <figure className="h-fit border border-line bg-white p-8">
              <blockquote>
                <p lang="ar" dir="rtl" className={`${amiri} text-start text-[26px] leading-[1.7] text-ink`}>«{habibiReview.quoteAr}»</p>
                <p lang="en" dir="ltr" className="mt-4 text-start font-serif text-[22px] italic leading-[1.5] text-ink">“{habibiReview.quoteEn}”</p>
              </blockquote>
              <figcaption className="mt-5 text-[14px] text-gold-dark">{L(habibiReview.name)} · {L(habibiReview.country)}</figcaption>
            </figure>
          )}
          <div className={habibiReview ? "" : "mx-auto w-full max-w-[860px]"}>
            <SectionHeading id="faq-title" title={L(HABIBI.faq.title)} italic={L(HABIBI.faq.italic)} className="mb-8" />
            <HabibiFaq items={faqs} />
          </div>
        </div>
      </section>

      {/* ENQUIRY FORM (pre-filled by "Book this package") */}
      <section id="enquire" aria-label={ar ? "نموذج الطلب" : "Enquiry form"} className={`scroll-mt-[60px] border-t border-line bg-linen ${pad}`}>
        <div className="mx-auto w-full max-w-[900px]">
          <HabibiEnquiry locale={locale} packages={views.map((p) => ({ id: p.id, title: p.title }))} />
        </div>
      </section>

      {/* 10. CLOSING CALL TO ACTION */}
      <section aria-labelledby="closing-title" className="relative isolate overflow-hidden px-[6%] py-[72px] text-center text-white lg:py-[96px]">
        <Image src={HABIBI.closing.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/55" />
        <p lang="ar" dir="rtl" className={`${amiri} text-[clamp(30px,4vw,52px)] font-bold leading-[1.4] text-[#E4D3B4]`}>{HABIBI.closing.welcome}</p>
        <h2 id="closing-title" className="mx-auto mt-4 max-w-[860px] font-serif text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.15]">{L(HABIBI.closing.title)}</h2>
        <p className={`mx-auto mt-5 max-w-[560px] text-white/90 ${ar ? "text-[18px] leading-[2]" : "text-[17px] leading-[1.7]"}`}>{L(HABIBI.closing.line)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#enquire" className="btn-light">{L(HABIBI.closing.plan)}</a>
          {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">{L(HABIBI.hero.whatsapp)}</a>}
        </div>
      </section>
    </div>
  );
}
