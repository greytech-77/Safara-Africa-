import type { Metadata } from "next";
import { CrumbArrow } from "@/components/Arrow";
import TripsBand from "@/components/TripsBand";
import { popularTrips } from "@/content/trip-cards";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, CATEGORIES, CATEGORY_INTROS, categoryFromSlug, categorySlug, postsIn, toCard } from "@/content/journal";
import { site } from "@/content/site";
import { abs, breadcrumbs, ld, publisher } from "@/lib/seo";
import PostGrid from "@/components/journal/PostGrid";
import JsonLd from "@/components/journal/JsonLd";

type Props = { params: Promise<{ category: string }> };

// only topics that have articles get a page
const live = () => CATEGORIES.filter((c) => posts.some((p) => p.category === c));

export const dynamicParams = false;
export function generateStaticParams() {
  return live().map((c) => ({ category: categorySlug(c) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = categoryFromSlug((await params).category);
  if (!c) return {};
  const title = `${c}: Tanzania travel guides | Safara Journal`;
  const url = `/journal/topic/${categorySlug(c)}`;
  return {
    title: { absolute: title },
    description: CATEGORY_INTROS[c],
    alternates: { canonical: url },
    openGraph: { type: "website", url, title, description: CATEGORY_INTROS[c], siteName: site.name, images: [{ url: "/journal/og-image", width: 1200, height: 630, alt: "The Safara Journal" }] },
    twitter: { card: "summary_large_image", title, description: CATEGORY_INTROS[c], images: ["/journal/og-image"] },
  };
}

export default async function TopicPage({ params }: Props) {
  const c = categoryFromSlug((await params).category);
  if (!c) notFound();
  const list = postsIn(c);
  if (!list.length) notFound();
  const url = `/journal/topic/${categorySlug(c)}`;

  const jsonLd = ld(
    {
      "@type": "CollectionPage",
      name: `${c} guides`,
      description: CATEGORY_INTROS[c],
      url: abs(url),
      isPartOf: { "@type": "Blog", name: "The Safara Journal", url: abs("/journal") },
      publisher,
      mainEntity: { "@type": "ItemList", itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/journal/${p.slug}`), name: p.fullTitle })) },
    },
    breadcrumbs([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }, { name: c, path: url }]),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="bg-[#5C3F26] px-[5%] pb-14 pt-12 text-white">
        <div className="mx-auto max-w-[1280px]">
          <nav aria-label="Breadcrumb" className="mb-6 text-[13px] text-[#c3cad4]">
            <ol className="flex flex-wrap gap-1.5">
              <li><Link href="/" className="hover:text-white">Home</Link> <CrumbArrow /></li>
              <li><Link href="/journal" className="hover:text-white">Journal</Link> <CrumbArrow /></li>
              <li aria-current="page">{c}</li>
            </ol>
          </nav>
          <p className="mb-3.5 text-[13px] tracking-[0.12em] text-[#c99a5b]">THE SAFARA JOURNAL</p>
          <h1 className="hero-title">{c} <em className="not-italic text-[#c99a5b]">guides</em></h1>
          <p className="mt-5 max-w-[620px] text-[16px] leading-[1.7] text-[#c3cad4]">{CATEGORY_INTROS[c]}</p>
        </div>
      </section>
      <section className="px-[5%] py-[48px]">
        <div className="mx-auto max-w-[1280px]">
          <PostGrid cards={list.map(toCard)} topics={[...live()]} lockedTopic={c} />
        </div>
      </section>
      <TripsBand title="Popular trips" italic="and prices" cards={popularTrips(8)} />
    </>
  );
}
