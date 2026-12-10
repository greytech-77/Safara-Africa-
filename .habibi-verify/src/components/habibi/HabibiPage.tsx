// Habibi in Serengeti: the whole page, in English or Arabic. Content lives in src/content/habibi.ts.
// Layout uses logical properties (ms-/me-/ps-/pe-/start-/end-/text-start), so it mirrors in Arabic by itself.
import Image from "next/image";
import SectionHeading from "@/components/home/SectionHeading";
import InteractiveShowcase from "@/components/style/InteractiveShowcase";
import { lodges, lodgeImg } from "@/content/lodges";
import { site } from "@/content/site";
import { abs } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";
import { localePath, type Locale } from "@/i18n/config";
import { HABIBI, flights, guides, habibiReview, holidays, packageUsd, packages, pick } from "@/content/habibi";
import HabibiPackages, { type PackageView } from "./HabibiPackages";
import HabibiFaq from "./HabibiFaq";
import HabibiEnquiry from "./HabibiEnquiry";
import GuideCard from "./GuideCard";

const pad = "px-[6%] py-[80px] lg:py-[110px]";
const inner = "mx-auto w-full max-w-[1240px]";
const amiri = "font-[family-name:var(--font-amiri)]";

// decorative eight-point star (two overlapping squares)
const Star = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 48 48" width="44" height="44" className={className} fill="none" stroke="currentColor" strokeWidth="1.2">
    <rect x="10" y="10" width="28" height="28" />
    <rect x="10" y="10" width="28" height="28" transform="rotate(45 24 24)" />
    <circle cx="24" cy="24" r="4" />
  </svg>
);

export default function HabibiPage({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const L = <T extends { en: string; ar: string }>(t: T) => pick(t, locale);
  const body = ar ? "text-[18px] font-light leading-[2]" : "text-[17px] font-light leading-[1.8]";
  const eyebrow = ar ? "text-[15px] text-gold-dark" : "text-[13px] uppercase tracking-[0.16em] text-gold-dark";
  const wa = waLink(HABIBI.whatsappHello);
  const pageUrl = abs(localePath(locale, "/habibi-in-serengeti"));

  // what the client component needs: the package text plus its USD price (from the tours data), or null
  const views: PackageView[] = packages.map((p) => ({
    id: p.id, days: p.days, image: p.image, imageAlt: p.imageAlt, tag: p.tag, title: p.title, route: p.route,
    plan: p.plan, faith: p.faith, included: p.included, bestMonths: p.bestMonths, usd: packageUsd(p) ?? null,
  }));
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
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ebony text-white md:min-h-[820px]">
        <Image src={HABIBI.hero.image} alt={L(HABIBI.hero.alt)} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45)_0%,rgba(0,0,0,0.25)_40%,rgba(0,0,0,0.7)_100%)]" />
        <div className="flex flex-1 flex-col items-center justify-center px-[6%] pb-10 pt-[140px] text-center [text-shadow:0_2px_16px_rgba(0,0,0,0.3)]">
          {ar ? (
            <>
              <h1 className={`${amiri} text-[clamp(52px,8vw,120px)] font-bold leading-[1.25]`}>{HABIBI.markAr}</h1>
              <p lang="en" dir="ltr" className="mt-1 font-[family-name:var(--font-display)] text-[clamp(26px,3vw,40px)] italic text-[#E4D3B4]">{HABIBI.markEn}</p>
            </>
          ) : (
            <>
              <p lang="ar" dir="rtl" className={`${amiri} text-[clamp(34px,3.6vw,52px)] font-bold leading-[1.3] text-[#E4D3B4]`}>{HABIBI.markAr}</p>
              <h1 className="mt-2 leading-none">
                <span className="block font-serif text-[clamp(80px,10vw,150px)] font-normal italic leading-[0.95]">Habibi</span>
                <span className="mt-3 block ps-[0.5em] font-sans text-[clamp(14px,1.6vw,20px)] font-normal uppercase tracking-[0.5em]">in Serengeti</span>
              </h1>
            </>
          )}
          <p className="mt-6 max-w-[760px] font-serif text-[24px] italic leading-[1.35] md:text-[30px]">{L(HABIBI.hero.tagline)}</p>
          <p className={`mt-4 max-w-[640px] ${ar ? "text-[18px] leading-[2]" : "text-[17px] leading-[1.7]"} text-white/90`}>{L(HABIBI.hero.text)}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#enquire" className="inline-flex min-h-[50px] items-center rounded-[2px] bg-linen px-7 text-[15px] text-espresso transition-colors hover:bg-sand">{L(HABIBI.hero.plan)}</a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[50px] items-center rounded-[2px] border border-white/80 px-7 text-[15px] text-white transition-colors hover:bg-white hover:text-ink">{L(HABIBI.hero.whatsapp)}</a>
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

      {/* 2. MEET YOUR GUIDES (real, confirmed guides only; hidden while there are none) */}
      {guides.length > 0 && (
        <section aria-labelledby="guides-title" className={pad}>
          <div className={inner}>
            <p className={eyebrow}>{L(HABIBI.guides.label)}</p>
            <SectionHeading id="guides-title" title={L(HABIBI.guides.title)} italic={L(HABIBI.guides.italic)} className="mt-4" />
            <p className={`mt-5 max-w-[640px] text-body ${body}`}>{L(HABIBI.guides.line)}</p>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => <GuideCard key={g.nameEn} guide={g} locale={locale} />)}
            </ul>
          </div>
        </section>
      )}

      {/* 3. PLANNED AROUND YOUR FAITH AND YOUR FAMILY (olive band) */}
      <section aria-labelledby="faith-title" className={`bg-olive text-linen ${pad}`}>
        <div className={inner}>
          <div className="flex flex-col items-center text-center">
            <Star className="text-[#E4D3B4]" />
            <SectionHeading id="faith-title" title={L(HABIBI.faith.title)} italic={L(HABIBI.faith.italic)} light center className="mt-6" />
          </div>
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {HABIBI.faith.items.map((it) => (
              <li key={it.title.en} className="border-t border-linen/30 pt-5">
                <h3 className="font-serif text-[26px] font-medium leading-tight">{L(it.title)}</h3>
                <p className={`mt-2 text-linen/90 ${ar ? "text-[17px] leading-[1.9]" : "text-[16px] leading-[1.75]"} font-light`}>{L(it.text)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. A DAY BUILT AROUND THE FIVE PRAYERS */}
      <section aria-labelledby="prayers-title" className={pad}>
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
                {!ar && s.prayer && <p lang="ar" dir="rtl" className={`${amiri} mt-0.5 text-start text-[24px] font-bold leading-[1.4] text-ink`}>{s.prayer}</p>}
                <p className={`mt-1 font-serif text-[22px] leading-snug text-ink ${ar ? "font-bold" : "font-medium"}`}>{L(s.line)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. FROM THE GULF TO THE SERENGETI (sand) */}
      <section aria-labelledby="gulf-title" className={`bg-sand ${pad}`}>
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
                    {L(f.from)} <span aria-hidden className="text-gold-dark">{ar ? "←" : "→"}</span><span className="sr-only">{ar ? " إلى " : " to "}</span> {L(f.to)}
                  </span>
                  <span className="text-[15px] text-stone">{L(f.airline)}{f.duration ? ` · ${L(f.duration)}` : ""}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[14px] text-stone">{L(HABIBI.gulf.note)}</p>
          </div>
        </div>
      </section>

      {/* 6. WHEN TO COME, BY YOUR CALENDAR */}
      <section aria-labelledby="calendar-title" className={pad}>
        <div className={inner}>
          <SectionHeading id="calendar-title" title={L(HABIBI.calendar.title)} italic={L(HABIBI.calendar.italic)} center className="mb-10" />
          <InteractiveShowcase
            label={L(HABIBI.calendar.label)}
            listClassName="no-scrollbar -mx-[6vw] flex gap-2.5 overflow-x-auto px-[6vw] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
            buttonClassName="min-h-[48px] shrink-0 rounded-[2px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-linen"
            panelClassName="mt-10"
            items={holidays.map((h) => ({
              id: h.key,
              button: L(h.name),
              panel: (
                <div className="grid gap-8 rounded-[4px] bg-sand p-5 md:grid-cols-2 md:items-center md:gap-12 md:p-8">
                  <div className="relative h-[260px] overflow-hidden rounded-[2px] md:h-[380px]">
                    <Image src={h.image} alt={L(h.imageAlt)} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
                  </div>
                  <div>
                    <p className={eyebrow}>{L(h.when)}</p>
                    <h3 className="mt-3 font-serif text-[32px] font-medium leading-tight text-ink">{L(h.title)}</h3>
                    <p className={`mt-4 text-body ${body}`}>{L(h.text)}</p>
                    <p className="mt-5 border-s-2 border-gold-dark ps-4 text-[16px] leading-[1.7] text-ink"><span className="font-medium">{L(HABIBI.calendar.tip)}: </span>{L(h.tip)}</p>
                    {h.key.startsWith("eid") && <p className="mt-3 text-[14px] text-stone">{L(HABIBI.calendar.moon)}</p>}
                  </div>
                </div>
              ),
            }))}
          />
        </div>
      </section>

      {/* 7. THE HABIBI PACKAGES (sand) */}
      <section id="packages" aria-labelledby="packages-title" className={`bg-sand ${pad}`}>
        <div className={inner}>
          <HabibiPackages
            items={views}
            locale={locale}
            heading={
              <div>
                {!ar && <p lang="ar" dir="rtl" className={`${amiri} text-start text-[24px] font-bold text-gold-dark`}>{HABIBI.packages.labelAr}</p>}
                <SectionHeading id="packages-title" title={L(HABIBI.packages.title)} italic={L(HABIBI.packages.italic)} className="mt-2" />
              </div>
            }
          />
        </div>
      </section>

      {/* 8. LODGES WE HAVE CHECKED FOR YOU (only lodges that confirmed in writing; hidden while there are none) */}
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

      {/* 9. ZANZIBAR, A FAMILIAR WELCOME (teal band) */}
      <section aria-labelledby="zanzibar-title" className="bg-[#3F5F62] text-linen">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[320px] lg:min-h-[560px]">
            <Image src={HABIBI.zanzibar.image} alt={L(HABIBI.zanzibar.imageAlt)} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="px-[6%] py-[70px] lg:px-[8%] lg:py-[100px]">
            {!ar && <p lang="ar" dir="rtl" className={`${amiri} text-start text-[30px] font-bold text-[#E4D3B4]`}>زنجبار</p>}
            <SectionHeading id="zanzibar-title" title={L(HABIBI.zanzibar.title)} italic={L(HABIBI.zanzibar.italic)} light className="mt-2" />
            {HABIBI.zanzibar.text.map((p, i) => <p key={i} className={`mt-6 text-linen/90 ${body}`}>{L(p)}</p>)}
          </div>
        </div>
      </section>

      {/* 10. REVIEW (real reviews only; hidden until there is one) + QUESTIONS FAMILIES ASK */}
      <section aria-labelledby="faq-title" className={pad}>
        <div className={`${inner} grid gap-12 ${habibiReview ? "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16" : ""}`}>
          {habibiReview && (
            <figure className="h-fit rounded-[4px] bg-sand p-8">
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
      <section id="enquire" aria-label={ar ? "نموذج الطلب" : "Enquiry form"} className={`scroll-mt-[110px] bg-sand ${pad}`}>
        <div className="mx-auto w-full max-w-[900px]">
          <HabibiEnquiry locale={locale} packages={views.map((p) => ({ id: p.id, title: p.title }))} />
        </div>
      </section>

      {/* 11. CLOSING CALL TO ACTION */}
      <section aria-labelledby="closing-title" className="relative isolate overflow-hidden px-[6%] py-[110px] text-center text-white lg:py-[150px]">
        <Image src={HABIBI.closing.image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-black/55" />
        <p lang="ar" dir="rtl" className={`${amiri} text-[clamp(30px,4vw,52px)] font-bold leading-[1.4] text-[#E4D3B4]`}>{HABIBI.closing.welcome}</p>
        <h2 id="closing-title" className="mx-auto mt-4 max-w-[860px] font-serif text-[clamp(34px,4.4vw,60px)] font-medium leading-[1.15]">{L(HABIBI.closing.title)}</h2>
        <p className={`mx-auto mt-5 max-w-[560px] text-white/90 ${ar ? "text-[18px] leading-[2]" : "text-[17px] leading-[1.7]"}`}>{L(HABIBI.closing.line)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#enquire" className="inline-flex min-h-[50px] items-center rounded-[2px] bg-espresso px-7 text-[15px] text-linen transition-colors hover:bg-espresso-dark">{L(HABIBI.closing.plan)}</a>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[50px] items-center rounded-[2px] border border-white/80 px-7 text-[15px] text-white transition-colors hover:bg-white hover:text-ink">{L(HABIBI.hero.whatsapp)}</a>
        </div>
        <p className="mt-8 text-[14px] text-white/80">{L(HABIBI.closing.trust)}</p>
      </section>
    </div>
  );
}
