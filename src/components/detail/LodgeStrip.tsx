"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type StripLodge = { name: string; location: string; image: string; slug: string };

// Card sizes cycle through this pattern; cards are centred vertically, so the row looks staggered.
// [desktop height, mobile height, desktop width, mobile width]
const SIZES = [
  [350, 250, 300, 220],
  [520, 380, 400, 290],
  [420, 300, 330, 240],
  [460, 340, 360, 260],
  [320, 260, 280, 220],
];

// "Where to stay": a full-bleed, swipeable strip of lodge photos with prev/next arrows on larger screens.
// The section background is passed in (className), so it stays whatever the page gives it.
export default function LodgeStrip({
  id, title, lodges, className = "", spacing = "py-10 lg:py-14", eyebrow, intro, link,
}: {
  id?: string; title: React.ReactNode; lodges: StripLodge[]; className?: string;
  // vertical padding of the section
  spacing?: string;
  // optional label above the title, line of text under it, and a link on the right (home page)
  eyebrow?: string; intro?: string; link?: { href: string; label: string };
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const titleId = `${id ?? "lodges"}-title`;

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
    <button
      type="button"
      onClick={() => page(dir)}
      disabled={disabled}
      aria-label={dir < 0 ? "Previous lodges" : "Next lodges"}
      className="grid place-items-center rounded-full border border-ink/20 p-3 text-ink transition-colors duration-300 hover:border-ochre hover:bg-ochre hover:text-white disabled:pointer-events-none disabled:opacity-30"
    >
      {dir < 0 ? <ChevronLeft size={20} aria-hidden /> : <ChevronRight size={20} aria-hidden />}
    </button>
  );

  return (
    <section id={id} aria-labelledby={titleId} className={`scroll-mt-16 ${spacing} ${className}`}>
      <div className="container-x mb-8 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          <h2 id={titleId} className="font-serif text-[30px] font-normal leading-[1.1] text-ink md:text-[48px]">{title}</h2>
          {intro && <p className="mt-5 text-lg leading-8 text-ink/70">{intro}</p>}
        </div>
        {link && <Link href={link.href} className="link-underline text-ink">{link.label}</Link>}
      </div>

      {/* full-bleed track; the first card lines up with the container's left edge */}
      <ul
        ref={track}
        className="no-scrollbar flex snap-x snap-proximity items-center gap-6 overflow-x-auto scroll-smooth py-4 lodge-strip lg:gap-10"
      >
        {lodges.map((l, i) => {
          const [h, hm, w, wm] = SIZES[i % SIZES.length];
          return (
            <li
              key={l.slug}
              style={{ "--h": `${h}px`, "--hm": `${hm}px`, "--w": `${w}px`, "--wm": `${wm}px` } as React.CSSProperties}
              className="w-[var(--wm)] shrink-0 snap-start md:w-[var(--w)]"
            >
              {/* photo shown clean (no overlay, no zoom); the location and name sit underneath */}
              <Link
                href={`/lodges/${l.slug}`}
                className="group block outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre"
              >
                <span className="relative block h-[var(--hm)] w-full overflow-hidden bg-sand md:h-[var(--h)]">
                  <Image
                    src={l.image}
                    alt={l.name}
                    fill
                    loading="lazy"
                    quality={90}
                    sizes={`(min-width:768px) ${Math.round(h * 1.5)}px, ${Math.round(hm * 1.5)}px`}
                    className="object-cover"
                  />
                </span>
                <span className="mt-4 block text-[11px] uppercase tracking-[0.18em] text-stone">{l.location}</span>
                <span className="mt-1.5 inline-block border-b border-transparent font-serif text-[22px] leading-tight text-ink transition-colors duration-300 group-hover:border-ink/60 group-hover:text-ochre-dark md:text-[26px]">{l.name}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* arrows, bottom right under the strip */}
      {lodges.length > 1 && <div className="container-x mt-6 hidden justify-end gap-4 md:flex">{arrow(-1, edges.start)}{arrow(1, edges.end)}</div>}
    </section>
  );
}
