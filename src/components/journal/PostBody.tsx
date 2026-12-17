import Image from "next/image";
import { Arrow } from "@/components/Arrow";
import Link from "next/link";
import type { Block } from "@/content/journal";
import { slugify } from "@/content/journal";
import { getItinerary, fromPrice, usd } from "@/content/itineraries";
import { Inline } from "./Inline";

// Tour card shown inside an article: photo left, details and price right.
export function InlineTourCard({ slug }: { slug: string }) {
  const t = getItinerary(slug);
  if (!t) return null;
  const from = fromPrice(t);
  const title = t.titleAccent ? `${t.title} ${t.titleAccent}` : t.title;
  return (
    <div className="my-8 flex flex-wrap border border-[#E7E4DF]">
      <div className="relative min-h-[180px] flex-[1_1_200px] bg-tint">
        <Image src={t.heroImages[0]?.src ?? ""} alt={title} fill sizes="(min-width:768px) 260px, 100vw" quality={80} className="object-cover" />
      </div>
      <div className="flex flex-[2_1_280px] flex-col gap-2 p-6">
        <span className="text-[13px] tracking-[0.12em] text-gold-dark">ITINERARY FOR THIS GUIDE</span>
        <span className="font-serif text-[28px] font-medium leading-[1.15] text-ink">{title}</span>
        <span className="text-[13px] text-[#4a4f57]">{t.days} {t.days === 1 ? "day" : "days"} · {t.category} · {t.route.map((r) => r.place).filter((p, i, a) => a.indexOf(p) === i).slice(0, 4).join(" · ")}</span>
        <span className="mt-1.5 flex flex-wrap items-center gap-4">
          <span className="text-[14px] text-ink">{from !== null ? <>From <strong className="text-[20px] font-semibold">{usd(from)}</strong> per person</> : "Price on request"}</span>
          <Link href={`/tours/${t.slug}`} className="inline-flex min-h-[44px] items-center rounded-[2px] bg-[#5C3F26] px-[18px] py-3 text-[13px] text-white transition-colors hover:bg-[#6E4D2F]">View itinerary <Arrow className="ms-2" /></Link>
        </span>
      </div>
    </div>
  );
}

// Dark call-to-action band inside an article; scrolls to the enquiry box.
export function InlineCta({ title = "Not sure what suits you?", text = "Tell us your dates. We reply within one working day with ideas and a clear price.", button = "Check my dates" }: { title?: string; text?: string; button?: string }) {
  return (
    <div className="my-9 flex flex-wrap items-center justify-between gap-5 bg-[#5C3F26] p-7 text-white">
      <span className="flex-[1_1_300px]">
        <span className="block font-serif text-[28px] font-medium leading-tight">{title}</span>
        <span className="mt-1 block text-[14px] leading-relaxed text-[#c3cad4]">{text}</span>
      </span>
      <a href="#enquire" className="inline-flex min-h-[48px] items-center bg-[#FDFCFA] px-[22px] py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-tint">{button}</a>
    </div>
  );
}

export default function PostBody({ blocks }: { blocks: Block[] }) {
  // insert a CTA band after the 2nd H2 if the post doesn't place one itself
  const list = [...blocks];
  if (!list.some((b) => "cta" in b)) {
    let seen = 0;
    const at = list.findIndex((b) => "h2" in b && ++seen === 3);
    list.splice(at === -1 ? list.length : at, 0, { cta: {} });
  }

  return (
    <>
      {list.map((b, i) => {
        if ("h2" in b) return <h2 key={i} id={slugify(b.h2)} className="mb-4 mt-11 scroll-mt-32 font-serif text-[30px] font-medium leading-[1.15] text-ink md:text-[36px]">{b.h2}</h2>;
        if ("h3" in b) return <h3 key={i} className="mb-3 mt-8 font-serif text-[24px] font-medium text-ink">{b.h3}</h3>;
        if ("p" in b) return <p key={i} className="mb-[18px] text-[17px] leading-[1.8] text-[#2d333c]"><Inline text={b.p} /></p>;
        if ("ul" in b)
          return (
            <ul key={i} className="mb-6 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-[#2d333c] marker:text-gold-dark">
              {b.ul.map((li, j) => <li key={j}><Inline text={li} /></li>)}
            </ul>
          );
        if ("table" in b)
          return (
            <figure key={i} className="mb-6">
              <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={b.table.caption ?? "Table"}>
                <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-ink text-linen">{b.table.head.map((h, j) => <th key={j} scope="col" className="px-4 py-3.5 font-semibold">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {b.table.rows.map((r, j) => (
                      <tr key={j}>{r.map((c, k) => (k === 0 ? <th key={k} scope="row" className="border-b border-[#E7E4DF] px-4 py-3.5 align-top font-semibold text-ink"><Inline text={c} /></th> : <td key={k} className="border-b border-[#E7E4DF] px-4 py-3.5 align-top text-[#2d333c]"><Inline text={c} /></td>))}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {b.table.caption && <figcaption className="mt-2 text-[13px] text-[#6b665e]">{b.table.caption}</figcaption>}
            </figure>
          );
        if ("tour" in b) return <InlineTourCard key={i} slug={b.tour} />;
        if ("cta" in b) return <InlineCta key={i} {...b.cta} />;
        return null;
      })}
    </>
  );
}
