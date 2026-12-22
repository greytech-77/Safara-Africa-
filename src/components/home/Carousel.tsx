"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import ItineraryCardView from "@/components/itinerary/ItineraryCardView";
import type { ItineraryCard } from "@/content/itineraries";
import type { Tier } from "@/content/itinerary-core";

export type TripItem = { card: ItineraryCard; groups?: string[]; comfort?: Tier }; // comfort: see ItineraryCardView
export type CarouselItem = {
  href: string;
  image: string;
  alt: string;
  label: string;
  title: string;
  meta?: string; // e.g. "11 days · from $2,530 per person"
  text?: string; // one-line answer (FAQ cards)
  cta: string;
};

const arrow =
  "grid size-[50px] place-items-center rounded-full border border-line-strong text-ink transition-colors duration-200 hover:border-ink disabled:pointer-events-none disabled:opacity-30";

// Horizontal carousel: heading row with prev/next arrows, items 400px wide with a 290px photo.
// Arrows move one item at a time; touch devices swipe with native scroll and scroll-snap.
// compact: less space under the heading, so the heading and whole cards fit one screen. The footer button sits under the cards.
// toolbar (e.g. filter pills): above the arrows on desktop, under the heading on smaller screens.
// center: the heading sits in the middle and the arrows stay at the right edge of the heading row.
export default function Carousel({ heading, items, footer, label, compact = false, toolbar, center = false }: { heading: ReactNode; items: (CarouselItem | TripItem)[]; footer?: ReactNode; label: string; compact?: boolean; toolbar?: ReactNode; center?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const t = track.current;
    t?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { t?.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  // a new list (e.g. another filter) starts again at the first item
  useEffect(() => {
    if (track.current) track.current.scrollLeft = 0;
    update();
  }, [items, update]);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    const first = t?.querySelector("li");
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap), behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className={`${center ? "relative flex justify-center sm:px-[124px]" : "flex items-end justify-between gap-6"} ${compact ? "mb-5" : "mb-8 lg:mb-10"}`}>
        {heading}
        <div className={`hidden shrink-0 flex-col items-end gap-4 sm:flex ${center ? "absolute bottom-0 right-0" : ""}`}>
          {toolbar && <div className="hidden lg:block">{toolbar}</div>}
          <div className="flex items-center gap-3">
          <button type="button" className={arrow} onClick={() => move(-1)} disabled={edge.start} aria-label={`Previous ${label}`}><ChevronLeft size={20} strokeWidth={1.5} aria-hidden /></button>
          <button type="button" className={arrow} onClick={() => move(1)} disabled={edge.end} aria-label={`Next ${label}`}><ChevronRight size={20} strokeWidth={1.5} aria-hidden /></button>
          </div>
        </div>
      </div>
      {toolbar && <div className="-mt-2 mb-6 lg:hidden">{toolbar}</div>}
      <ul ref={track} className="no-scrollbar -mx-[6vw] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[6vw] px-[6vw] xl:mx-0 xl:scroll-px-0 xl:px-0">
        {items.map((it) => "card" in it ? (
          <li key={it.card.slug} className="flex w-[min(300px,80vw)] shrink-0 snap-start"><ItineraryCardView c={it.card} comfort={it.comfort} sizes="(min-width:640px) 300px, 80vw" /></li>
        ) : (
          <li key={it.href + it.title} className="w-[min(400px,80vw)] shrink-0 xl:w-[calc((100%-48px)/3)] snap-start">
            <Link href={it.href} className="group block">
              <span className="relative block h-[240px] overflow-hidden bg-tint sm:h-[290px]">
                <Image src={it.image} alt={it.alt} fill sizes="(min-width:640px) 400px, 80vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              </span>
              <span className="mt-4 block text-[13px] uppercase tracking-[0.14em] text-gold-dark">{it.label}</span>
              <span className="mt-1.5 line-clamp-2 block font-serif text-[27px] font-medium leading-[1.15] text-ink">{it.title}</span>
              {it.meta && <span className="mt-1.5 block text-[15px] text-stone">{it.meta}</span>}
              {it.text && <span className="mt-1.5 block text-[15px] leading-[1.6] text-body">{it.text}</span>}
              <span className="mt-2.5 inline-block text-[15px] text-ink underline decoration-gold-light decoration-1 underline-offset-4 group-hover:decoration-ink">{it.cta}</span>
            </Link>
          </li>
        ))}
      </ul>
      {footer && <div className={"mt-8 flex justify-center lg:mt-10"}>{footer}</div>}
    </div>
  );
}
