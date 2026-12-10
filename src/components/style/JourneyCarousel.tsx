"use client";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CarouselItem } from "@/components/home/Carousel";

export type ArrowStyle = "outline-circle" | "filled-square" | "soft-circle" | "outline-square";

// Arrow looks; colours come from the page theme (--accent, --ink). Outlined arrows use the line-strong border.
const ARROWS: Record<ArrowStyle, string> = {
  "outline-circle": "rounded-full border border-[var(--line-strong,#CDBFA9)] text-[var(--accent,#2B2620)] hover:border-[var(--accent,#2B2620)]",
  "filled-square": "bg-[var(--accent)] text-white hover:brightness-110",
  "soft-circle": "rounded-full border border-[var(--line-strong,#CDBFA9)] bg-white text-[var(--accent,#2B2620)] hover:border-[var(--accent,#2B2620)]",
  "outline-square": "border border-[var(--line-strong,#CDBFA9)] text-[var(--accent,#2B2620)] hover:border-[var(--accent,#2B2620)]",
};

// The journey carousel for the travel-style pages: 290px photos, label, title, "N days · from $X per person", "Discover".
// Arrows move one card; touch devices swipe with native scroll-snap. Photo corners follow --radius.
export default function JourneyCarousel({ heading, items, footer, arrows = "outline-circle", label = "journey" }: { heading: ReactNode; items: CarouselItem[]; footer?: ReactNode; arrows?: ArrowStyle; label?: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const t = track.current;
    if (t) setEdge({ start: t.scrollLeft <= 4, end: t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const t = track.current;
    t?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { t?.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update]);

  const move = (dir: 1 | -1) => {
    const t = track.current;
    const first = t?.querySelector("li");
    if (!t || !first) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (first.getBoundingClientRect().width + gap), behavior: reduced ? "auto" : "smooth" });
  };

  const btn = `grid size-[50px] place-items-center transition-[background-color,color,filter] duration-200 disabled:pointer-events-none disabled:opacity-30 ${ARROWS[arrows]}`;
  const many = items.length > 1;

  return (
    <div>
      <div className="mb-8 flex items-end justify-between gap-6 lg:mb-10">
        {heading}
        {many && (
          <div className="hidden shrink-0 items-center gap-3 sm:flex">
            <button type="button" className={btn} onClick={() => move(-1)} disabled={edge.start} aria-label={`Previous ${label}`}><ChevronLeft size={20} strokeWidth={1.5} aria-hidden /></button>
            <button type="button" className={btn} onClick={() => move(1)} disabled={edge.end} aria-label={`Next ${label}`}><ChevronRight size={20} strokeWidth={1.5} aria-hidden /></button>
          </div>
        )}
      </div>
      <ul ref={track} className="no-scrollbar -mx-[6vw] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[6vw] px-[6vw] xl:mx-0 xl:scroll-px-0 xl:px-0">
        {items.map((it) => (
          <li key={it.href + it.title} className="w-[min(400px,80vw)] shrink-0 snap-start">
            <Link href={it.href} className="group block">
              <span className="relative block h-[240px] overflow-hidden rounded-[var(--radius)] bg-[var(--accent-soft)] sm:h-[290px]">
                <Image src={it.image} alt={it.alt} fill sizes="(min-width:640px) 400px, 80vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
              </span>
              <span className="mt-4 block text-[13px] uppercase tracking-[0.14em] text-[var(--label)]">{it.label}</span>
              <span className="mt-1.5 line-clamp-2 block font-serif text-[27px] font-medium leading-[1.15] text-[var(--ink,#2B2620)]">{it.title}</span>
              {it.meta && <span className="mt-1.5 block text-[15px] font-light text-stone">{it.meta}</span>}
              <span className="mt-2.5 inline-block text-[15px] text-[var(--accent,#2B2620)] underline decoration-[var(--link-line,#B8925A)] decoration-1 underline-offset-4 group-hover:decoration-[var(--accent,#2B2620)]">{it.cta}</span>
            </Link>
          </li>
        ))}
      </ul>
      {footer && <div className="mt-8 flex justify-center lg:mt-10">{footer}</div>}
    </div>
  );
}
