"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type RailItem = { title: string; text?: string; image: string; href: string };

// Tall photos in a swipeable row, title and text over the bottom of each photo. Arrows page through on larger screens.
export default function PhotoRail({ items, label }: { items: RailItem[]; label: string }) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  const page = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  const arrow = (dir: 1 | -1, disabled: boolean) => (
    <button type="button" onClick={() => page(dir)} disabled={disabled} aria-label={dir < 0 ? "Previous" : "Next"}
      className="grid size-11 place-items-center rounded-full border border-line-strong text-ink transition-colors duration-200 hover:border-ink disabled:pointer-events-none disabled:opacity-30">
      {dir < 0 ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
    </button>
  );

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto">
        {items.map((it) => (
          <li key={it.title} className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-2rem)/2.4)] lg:w-[calc((100%-3rem)/3.4)]">
            <Link href={it.href} className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
              <Image src={it.image} alt={it.title} fill quality={85} sizes="(min-width:1024px) 56vw, (min-width:640px) 80vw, 150vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="block font-serif text-[2rem] font-normal leading-tight">{it.title}</span>
                {it.text && <span className="mt-2 block text-sm text-white/85">{it.text}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {items.length > 3 && <div className="mt-6 hidden justify-end gap-3 sm:flex">{arrow(-1, edges.start)}{arrow(1, edges.end)}</div>}
    </div>
  );
}
