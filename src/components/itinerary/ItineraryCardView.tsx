import Image from "next/image";
import Link from "next/link";
import type { ItineraryCard } from "@/content/itineraries";

// Itinerary card for /tours and "Similar journeys". No data imports, so client components can use it.
const usd = (n: number) => "$" + n.toLocaleString("en-US");

export default function ItineraryCardView({ c }: { c: ItineraryCard }) {
  const route = c.route.filter((r, i, a) => a.indexOf(r) === i);
  return (
    <Link href={`/tours/${c.slug}`}
      className="group flex h-full flex-col overflow-hidden border border-[#e6dfd3] bg-white text-ink transition-shadow duration-300 hover:shadow-[0_14px_34px_-18px_rgba(20,27,38,0.35)]">
      <span className="relative block aspect-[4/3] overflow-hidden bg-[#e6dfd3]">
        <Image src={c.image} alt={c.title} fill sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw" quality={85}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        <span className="absolute left-4 top-4 bg-white px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-ink">
          {c.days} {c.days === 1 ? "DAY" : "DAYS"}
        </span>
        {c.style && (
          <span className="absolute right-4 top-4 bg-ink/90 px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] text-white">
            {c.style.toUpperCase()}
          </span>
        )}
      </span>
      <span className="flex flex-1 flex-col gap-2.5 p-6">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[#8A6532]">
          {c.category.toUpperCase()}{c.country !== "Tanzania" ? ` · ${c.country.toUpperCase()}` : ""}
        </span>
        <span className="font-serif text-[25px] font-medium leading-[1.15] transition-colors group-hover:text-[#8A6532]">{c.title}</span>
        <span className="line-clamp-2 text-[13px] leading-relaxed text-[#6b665e]">{route.join(" · ")}</span>
        <span className="mt-auto flex items-end justify-between gap-4 border-t border-[#e6dfd3] pt-4">
          <span className="flex flex-col">
            <span className="text-[11px] tracking-[0.08em] text-[#6b665e]">FROM</span>
            <span className="text-[17px] font-semibold">{c.from !== null ? usd(c.from) : "[PRICE]"} <span className="text-[12px] font-normal text-[#6b665e]">per person</span></span>
          </span>
          <span className="text-[13px] font-semibold text-[#8A6532] group-hover:underline underline-offset-4">
            View journey
          </span>
        </span>
      </span>
    </Link>
  );
}
