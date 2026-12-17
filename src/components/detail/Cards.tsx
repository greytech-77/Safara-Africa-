// Shared building blocks for the destination and lodge pages.
import Image from "next/image";
import Link from "next/link";

// Section band: edge-to-edge padding, all on the one warm white; tone line adds a hairline above and below.
export function Band({ id, tone = "plain", label, children, className = "", tight = false }: { id?: string; tone?: "plain" | "line"; label?: string; children: React.ReactNode; className?: string; tight?: boolean }) {
  return (
    <section id={id} aria-label={label} className={`scroll-mt-16 ${tight ? "py-10 lg:py-14" : "py-[48px] lg:py-[64px]"} ${tone === "line" ? "border-y border-line bg-linen" : "bg-linen"} ${className}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export const H2 = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-serif text-[clamp(1.9rem,3.2vw,2.6rem)] font-normal leading-[1.15] text-ink ${className}`}>{children}</h2>
);

export type CardItem = { title: string; text?: string; image: string; href?: string };

// Photo cards: 3:2 photo, then a serif title and a line of text.
export function ImageCards({ items, columns = 3 }: { items: CardItem[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-8 ${cols}`}>
      {items.map((it) => {
        const body = (
          <>
            <div className="relative aspect-[3/2] overflow-hidden bg-tint">
              <Image src={it.image} alt={it.title} fill quality={85} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
            </div>
            <h3 className="mt-4 font-serif text-[1.65rem] font-normal leading-tight text-ink transition-colors duration-300 group-hover:text-ochre">{it.title}</h3>
            {it.text && <p className="mt-1 leading-7 text-ink/75">{it.text}</p>}
          </>
        );
        return <li key={it.title}>{it.href ? <Link href={it.href} className="group block">{body}</Link> : <div className="group">{body}</div>}</li>;
      })}
    </ul>
  );
}

export type LodgeTile = { slug: string; name: string; area: string; country: string; image: string };

// Lodge grid: tall photo with square corners, then the place and the lodge name (a fine line draws under it on hover).
export function LodgeCards({ lodges, className = "" }: { lodges: LodgeTile[]; className?: string }) {
  return (
    <ul className={`grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {lodges.map((l) => (
        <li key={l.slug}>
          <Link href={`/lodges/${l.slug}`} className="group block">
            <div className="relative mb-4 aspect-[31/40] overflow-hidden bg-tint">
              <Image src={l.image} alt={l.name} fill quality={85} sizes="(min-width:1024px) 66vw, (min-width:640px) 100vw, 200vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]" />
            </div>
            <p className="text-ink/75">{l.area}, {l.country}</p>
            <h3 className="mt-2 inline border-b border-transparent font-serif text-2xl font-normal leading-tight text-ink transition-colors duration-500 group-hover:border-ink/75">{l.name}</h3>
          </Link>
        </li>
      ))}
    </ul>
  );
}

// White card with a soft shadow.
export const card = "bg-white p-6 shadow-[0_4px_3px_rgba(0,0,0,0.08)] sm:p-7";

export function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 fill-ochre">
      <path d="M6.2 11.6 2.6 8l1.1-1.1 2.5 2.5 6.1-6.1L13.4 4.4z" />
    </svg>
  );
}

// Card with an uppercase label and a ticked list.
export function TickCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className={card}>
      <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((x) => <li key={x} className="flex items-start gap-3 font-medium text-ink"><Tick />{x}</li>)}
      </ul>
    </div>
  );
}

// Question accordion with hairline dividers.
export function FaqList({ faqs }: { faqs: string[][] }) {
  return (
    <div className="max-w-4xl divide-y divide-ink/15 border-y border-ink/15">
      {faqs.map(([q, a]) => (
        <details key={q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.2rem] font-medium text-ink">
            {q}
            <span aria-hidden className="mt-0.5 text-xl text-ochre transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-[62ch] leading-8 text-ink/80">{a}</p>
        </details>
      ))}
    </div>
  );
}

// Two-column list of titles and lines of text, divided by hairlines.
export function TextList({ items }: { items: string[][] }) {
  return (
    <ul className="grid gap-x-16 md:grid-cols-2">
      {items.map(([t, x]) => (
        <li key={t} className="border-b border-ink/15 py-6">
          <h3 className="font-serif text-[1.65rem] font-normal leading-tight text-ink">{t}</h3>
          {x && <p className="mt-1 text-ink/75">{x}</p>}
        </li>
      ))}
    </ul>
  );
}
