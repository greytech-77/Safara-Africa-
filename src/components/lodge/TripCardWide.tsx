import Image from "next/image";
import Link from "next/link";
import type { ItineraryCard } from "@/content/itineraries";

const usd = (n: number) => "$" + n.toLocaleString("en-US");
export const squareBtn = "inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors duration-[250ms]";

// One trip as a wide card: photo left with a days tag, details centred on the right (stacked on phones).
export default function TripCardWide({ c }: { c: ItineraryCard }) {
  const route = c.route.filter((r, i, a) => a.indexOf(r) === i);
  return (
    <article className="grid border border-sand bg-white md:grid-cols-2">
      <div className="relative aspect-[3/2] bg-tint md:aspect-auto md:min-h-[340px]">
        <Image src={c.image} alt={`${c.title}: ${route.slice(0, 3).join(", ")}`} fill sizes="(min-width:1280px) 600px, (min-width:768px) 47vw, 92vw" className="object-cover" />
        <span className="absolute left-0 top-0 bg-espresso px-3.5 py-2 text-[12px] uppercase tracking-[0.16em] text-white">{c.days} {c.days === 1 ? "day" : "days"}</span>
        {c.flyIn && <span className="absolute left-0 top-[34px] bg-white/95 px-3.5 py-2 text-[12px] uppercase tracking-[0.16em] text-ink">Fly-in option</span>}
      </div>
      <div className="flex flex-col items-center justify-center px-6 py-10 text-center sm:px-10">
        {(c.style || c.category) && <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">{c.style || c.category}</p>}
        <h3 className="mt-3 font-serif text-[30px] font-medium leading-[1.1] text-ink md:text-[36px]">{c.title}</h3>
        {route.length > 0 && <p className="mt-3 text-[14px] leading-[1.6] text-stone">{route.join(" · ")}</p>}
        <p className="mt-4 text-[15px] text-ink">{c.from !== null ? <>From <strong className="font-semibold">{usd(c.from)}</strong> per person</> : "Price on request"}</p>
        <Link href={`/tours/${c.slug}`} aria-label={`View journey: ${c.title}`} className={`${squareBtn} mt-7 bg-espresso text-white hover:bg-ink`}>View journey</Link>
      </div>
    </article>
  );
}
