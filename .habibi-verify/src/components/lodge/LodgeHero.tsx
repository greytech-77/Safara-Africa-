import Image from "next/image";
import Link from "next/link";

// Lodge hero: full-bleed photo (780px, 600px on phones) with a dark fade at the bottom, breadcrumb, area · country label,
// the lodge name (h1), an italic one-liner and a fact bar. Fact cells only show when the data exists.
export default function LodgeHero({
  image,
  alt,
  crumbs,
  label,
  name,
  tagline,
  facts,
}: {
  image: string;
  alt: string;
  crumbs: { label: string; href?: string }[];
  label: string;
  name: string;
  tagline?: string;
  facts: [string, string][];
}) {
  return (
    <section className="relative isolate flex h-[600px] flex-col justify-end overflow-hidden bg-ebony text-white md:h-[780px]">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.35)_0%,rgba(0,0,0,0.05)_28%,rgba(0,0,0,0.2)_50%,rgba(0,0,0,0.72)_100%)]" />
      <div className="px-[6%] pb-8 md:pb-10">
        <div className="mx-auto max-w-[1240px]">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-white">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  {i > 0 && <span aria-hidden>›</span>}
                  {c.href ? <Link href={c.href} className="hover:underline hover:underline-offset-4">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <p className="mt-4 text-[13px] uppercase tracking-[0.18em] text-[#F0E2C8]">{label}</p>
          <h1 className="mt-2 font-serif text-[clamp(64px,8.6vw,124px)] font-medium leading-[0.98] [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] [text-wrap:balance]">{name}</h1>
          {tagline && <p className="mt-3 max-w-[680px] font-serif text-[21px] italic leading-[1.35] text-white/95 md:text-[28px]">{tagline}</p>}
        </div>
      </div>
      {facts.length > 0 && (
        <dl className={`grid grid-cols-2 bg-[#1f1a15]/70 backdrop-blur-sm ${["md:grid-cols-1", "md:grid-cols-2", "md:grid-cols-3", "md:grid-cols-4"][facts.length - 1]}`}>
          {facts.map(([k, v], i) => (
            <div key={k} className={`border-white/15 px-[6%] py-4 md:px-8 md:py-5 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} ${i > 0 ? "md:border-l" : "md:pl-[max(6vw,calc((100vw-1240px)/2))]"}`}>
              <dt className="text-[12px] uppercase tracking-[0.16em] text-[#F0E2C8]">{k}</dt>
              <dd className="mt-1 text-[15px] text-white md:text-[17px]">{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
