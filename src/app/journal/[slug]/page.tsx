import type { Metadata } from "next";
import { CrumbArrow } from "@/components/Arrow";
import TripsBand from "@/components/TripsBand";
import { popularTrips, tripsForTours } from "@/content/trip-cards";
import { tours } from "@/content/tours";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPost, headings, fmtDate, categorySlug, toCard } from "@/content/journal";
import { site } from "@/content/site";
import { abs, breadcrumbs, ld, publisher } from "@/lib/seo";
import PostBody from "@/components/journal/PostBody";
import ArticleToc from "@/components/journal/ArticleToc";
import FaqAccordion from "@/components/journal/FaqAccordion";
import { ArticleEnquiry } from "@/components/journal/LeadForm";
import WhatsAppLink from "@/components/journal/WhatsAppLink";
import JsonLd from "@/components/journal/JsonLd";
import { Inline } from "@/components/journal/Inline";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  const url = `/journal/${p.slug}`;
  const image = { url: p.heroImage.src, width: p.heroImage.width, height: p.heroImage.height, alt: p.heroImage.alt };
  return {
    title: { absolute: p.seoTitle },
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "article", url, title: p.seoTitle, description: p.metaDescription, siteName: site.name, images: [image],
      publishedTime: p.publishedAt, modifiedTime: p.updatedAt, section: p.category, tags: p.tags,
    },
    twitter: { card: "summary_large_image", title: p.seoTitle, description: p.metaDescription, images: [image] },
  };
}

// 5% side margins, content up to 1280px wide (the same measure as the journal index)
const wrap = "mx-auto w-[90%] max-w-[1280px]";

export default async function ArticlePage({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const toc = [{ id: "in-short", text: "In short" }, ...headings(p), ...(p.faqs.length ? [{ id: "faqs", text: "FAQs" }] : [])];
  const related = p.relatedPostSlugs.map(getPost).filter((x) => !!x).slice(0, 3);
  const own = p.relatedTourSlug ? tripsForTours(tours.filter((t) => t.slug === p.relatedTourSlug)) : [];
  const articleTrips = [...own, ...popularTrips(8).filter((c) => !own.some((o) => o.slug === c.slug))];
  const url = `/journal/${p.slug}`;
  const topicUrl = `/journal/topic/${categorySlug(p.category)}`;

  const jsonLd = ld(
    {
      "@type": "BlogPosting",
      "@id": `${abs(url)}#article`,
      headline: p.fullTitle.slice(0, 110),
      description: p.metaDescription,
      image: [abs(p.heroImage.src)],
      datePublished: p.publishedAt,
      dateModified: p.updatedAt,
      mainEntityOfPage: abs(url),
      articleSection: p.category,
      keywords: p.tags.join(", "),
      wordCount: undefined,
      // author bylines are hidden until the guides' real names are in (AUTHORS in content/journal.ts), so credit the company
      author: { "@id": publisher["@id"] },
      publisher,
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }, { name: p.category, path: topicUrl }, { name: p.fullTitle, path: url }]),
    ...(p.faqs.length
      ? [{ "@type": "FAQPage", mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a.replace(/\*\*|\[|\]\([^)]*\)/g, "") } })) }]
      : []),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* space under the fixed (white) header */}

      <header className={`${wrap} pb-8 pt-10`}>
        <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-[#6b665e]">
          <ol className="flex flex-wrap gap-1.5">
            <li><Link href="/" className="hover:text-ink">Home</Link> <CrumbArrow /></li>
            <li><Link href="/journal" className="hover:text-ink">Journal</Link> <CrumbArrow /></li>
            <li><Link href={topicUrl} className="hover:text-ink">{p.category}</Link></li>
          </ol>
        </nav>
        <p className="mb-3.5 text-[13px] tracking-[0.12em] text-gold-dark">{p.category.toUpperCase()}{p.destination ? ` · ${p.destination.toUpperCase()}` : ""}</p>
        <h1 className="m-0 max-w-[980px] font-serif text-[40px] font-medium leading-[1.06] text-ink md:text-[56px] lg:text-[64px] lg:leading-[1.04]">
          {p.title}
          {p.titleAccent && <> <em className="not-italic">{p.titleAccent}</em></>}
        </h1>
        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3.5 text-[13px] text-[#4a4f57]">
          <span>Updated <time dateTime={p.updatedAt}>{fmtDate(p.updatedAt)}</time></span>
          <span>{p.readingTime} min read</span>
          <span>By {site.name}</span>
        </div>
      </header>

      <figure className={wrap}>
        <div className="relative h-[280px] bg-[#b9a27a] sm:h-[400px] lg:h-[520px]">
          <Image src={p.heroImage.src} alt={p.heroImage.alt} fill priority quality={85} sizes="(min-width:1280px) 1280px, 100vw" className="object-cover" />
        </div>
        {p.heroImage.caption && <figcaption className="mt-2 text-[13px] text-[#6b665e]">{p.heroImage.caption}</figcaption>}
      </figure>

      <div className={`${wrap} flex flex-wrap items-start gap-10 pb-16 pt-12`}>
        {/* left: table of contents + share (large screens) */}
        <aside className="hidden max-w-[240px] flex-[1_1_200px] self-start xl:sticky xl:top-[120px] xl:block">
          <ArticleToc items={toc} title={p.fullTitle} slug={p.slug} />
        </aside>

        <article className="min-w-0 max-w-[720px] flex-[999_1_520px]">
          {/* contents for smaller screens */}
          <details className="mb-6 border border-[#E7E4DF] p-4 xl:hidden">
            <summary className="cursor-pointer text-[13px] tracking-[0.12em] text-[#6b665e]">ON THIS PAGE</summary>
            <ol className="mt-3 flex flex-col gap-2 text-[14px]">
              {toc.map((t) => <li key={t.id}><a href={`#${t.id}`} className="text-ink hover:text-gold-dark">{t.text}</a></li>)}
            </ol>
          </details>

          <div id="in-short" className="mb-8 scroll-mt-32 border-t-[3px] border-[#8A6532] border-x border-b border-x-line border-b-line bg-white px-7 py-6">
            <p className="mb-2.5 text-[13px] tracking-[0.12em] text-gold-dark">IN SHORT</p>
            <ul className="list-disc space-y-1 pl-[18px] text-[15px] leading-[1.8] text-[#2d333c]">
              {p.inShort.map((s, i) => <li key={i}><Inline text={s} /></li>)}
            </ul>
          </div>

          <PostBody blocks={p.body} />

          {p.faqs.length > 0 && (
            <section aria-labelledby="faqs" className="mt-12">
              <h2 id="faqs" className="mb-4 scroll-mt-32 font-serif text-[30px] font-medium leading-[1.15] text-ink md:text-[36px]">Frequently asked questions</h2>
              <FaqAccordion faqs={p.faqs} id={`faq-${p.slug}`} />
            </section>
          )}
        </article>

        {/* right: enquiry box */}
        <aside id="enquire" aria-labelledby="enquire-title" className="flex w-full scroll-mt-28 flex-col gap-3 self-start border border-[#E7E4DF] p-7 sm:max-w-[360px] sm:flex-[1_1_300px] lg:sticky lg:top-[120px]">
          <p className="text-[13px] tracking-[0.12em] text-gold-dark">PLAN THIS TRIP</p>
          <h2 id="enquire-title" className="font-serif text-[28px] font-medium leading-[1.1] text-ink">{p.enquiryTitle ?? "Plan your Tanzania trip with us"}</h2>
          <p className="text-[13px] text-[#4a4f57]">A free, tailor-made proposal. We reply within one working day.</p>
          <ArticleEnquiry pageSlug={p.slug} />
          <WhatsAppLink pageTitle={p.fullTitle} page={p.slug} className="flex min-h-[48px] items-center justify-center border border-line-strong px-4 py-3 text-[14px] text-ink transition-colors hover:border-ink">
            Chat on WhatsApp
          </WhatsAppLink>
          {site.licenceNumber && <p className="text-[14px] text-[#6b665e]">TALA licence {site.licenceNumber}</p>}
        </aside>
      </div>

      <TripsBand tone="linen" title="Trips" italic="to start from" cards={articleTrips} />

      {related.length > 0 && (
        <section aria-labelledby="keep-planning" className="border-y border-line bg-linen px-[5%] py-[48px]">
          <div className="mx-auto max-w-[1280px]">
            <h2 id="keep-planning" className="mb-7 font-serif text-[34px] font-medium md:text-[40px]">Keep <em className="not-italic">planning</em></h2>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-7">
              {related.map((r) => {
                const c = toCard(r);
                return (
                  <li key={r.slug}>
                    <Link href={`/journal/${r.slug}`} className="group flex flex-col gap-2.5 text-ink">
                      <span className="relative block h-[180px] overflow-hidden bg-tint">
                        <Image src={c.image} alt={c.alt} fill sizes="(min-width:1024px) 400px, 100vw" quality={80} className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                      </span>
                      <span className="text-[13px] tracking-[0.16em] text-gold-dark">{c.category.toUpperCase()}</span>
                      <span className="font-serif text-[24px] font-medium leading-[1.15] transition-colors group-hover:text-gold-dark">{c.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section className="bg-[#5C3F26] px-[5%] py-[48px] text-center text-white">
        <h2 className="mb-3 font-serif text-[36px] font-medium md:text-[44px]">Ready to see it for yourself?</h2>
        <p className="mb-6 text-[15px] text-[#c3cad4]">Tell us when you&apos;d like to travel. We&apos;ll plan the right parks, camps and pace for your dates.</p>
        <a href="#enquire" className="inline-flex min-h-[48px] items-center bg-[#FDFCFA] px-[30px] py-4 text-[14px] font-semibold text-ink transition-colors hover:bg-tint">Start planning</a>
      </section>
    </>
  );
}
