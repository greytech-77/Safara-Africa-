"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const DEMONYM: Record<string, string> = { Tanzania: "Tanzanian", Kenya: "Kenyan", Uganda: "Ugandan", Rwanda: "Rwandan" };

export type FinderLodge = { slug: string; name: string; area: string; country: string; image: string; thumb: string; line: string; featured?: boolean };

// Country tabs (kept in the URL as ?country=). The list of lodges sits on the left; the photo on the
// right follows whichever lodge is hovered or focused.
export default function LodgeFinder({ lodges, countries, initial }: { lodges: FinderLodge[]; countries: string[]; initial?: string }) {
  const tabs = countries.map((c) => c.toLowerCase());
  const [sel, setSel] = useState(initial && tabs.includes(initial) ? initial : tabs[0]);
  const [active, setActive] = useState<string | null>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const touchX = useRef<number | null>(null);

  const name = (t: string) => countries.find((c) => c.toLowerCase() === t) ?? t;
  const choose = (t: string, focus = false) => {
    setSel(t);
    setActive(null);
    setIdx(0);
    const url = new URL(window.location.href);
    url.searchParams.set("country", t);
    window.history.replaceState(null, "", url);
    if (focus) btns.current[tabs.indexOf(t)]?.focus();
  };
  const onKey = (e: React.KeyboardEvent) => {
    const i = tabs.indexOf(sel);
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let k = step !== undefined ? (i + step + tabs.length) % tabs.length : undefined;
    if (e.key === "Home") k = 0;
    if (e.key === "End") k = tabs.length - 1;
    if (k === undefined) return;
    e.preventDefault();
    choose(tabs[k], true);
  };

  const list = lodges.filter((l) => l.country.toLowerCase() === sel);
  const feature = list.find((l) => l.slug === active) ?? list.find((l) => l.featured) ?? list[0];

  // Mobile slideshow: restarts at the first place when the country changes; the 4s timer resets on every change.
  const slide = list[idx] ?? list[0];
  const go = (step: number) => setIdx((i) => (i + step + list.length) % list.length);
  useEffect(() => {
    if (list.length < 2) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % list.length), 4000);
    return () => clearTimeout(t);
  }, [idx, sel, list.length]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="find-title" className="font-serif text-[clamp(40px,4.2vw,58px)] font-medium leading-[1.05] text-ink">
          <span className="block">Find</span>
          <span className="block font-normal italic">your place</span>
        </h2>
      </div>

      {tabs.length > 1 && <div role="group" aria-label="Country" onKeyDown={onKey} className="no-scrollbar -mx-[6vw] mt-8 flex gap-8 overflow-x-auto border-b border-line px-[6vw] sm:mx-0 sm:px-0">
        {tabs.map((t, i) => (
          <button
            key={t}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-pressed={t === sel}
            tabIndex={t === sel ? 0 : -1}
            onClick={() => choose(t)}
            className="-mb-px shrink-0 border-b-2 border-transparent pb-3 font-serif text-[24px] text-stone transition-colors hover:text-ink aria-pressed:border-ink aria-pressed:text-ink"
          >
            {name(t)}
          </button>
        ))}
      </div>}

      {/* Mobile: slideshow with the description on the photo, arrows, and auto-advance every 4s */}
      {slide && (
        <div className="mt-8 lg:hidden">
          <div
            className="relative h-[440px] overflow-hidden rounded-[2px] bg-ink"
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
            }}
          >
            {list.map((l, i) => (
              <Image
                key={l.slug}
                src={l.image}
                alt=""
                fill
                sizes="100vw"
                className={`object-cover transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${i === idx ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <Link href={`/lodges/${slide.slug}`} className="absolute inset-0 z-10 flex flex-col justify-end p-6 pb-7 text-white" aria-live="polite">
              <span key={slide.slug} className="animate-[leap-in_.6s_ease-out] motion-reduce:animate-none">
                <span className="block text-[12px] uppercase tracking-[0.16em] text-white/80">{slide.area}</span>
                <span className="mt-1 block font-serif text-[30px] leading-tight">{slide.name}</span>
                <span className="mt-2 line-clamp-3 block text-[15px] leading-[1.6] text-white/90">{slide.line}</span>
              </span>
            </Link>
            {list.length > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous place" className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow transition-colors hover:bg-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next place" className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-ink shadow transition-colors hover:bg-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </>
            )}
          </div>
          <Link href={`/lodges/country/${sel}`} className="mt-6 inline-flex min-h-[48px] items-center rounded-[2px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink">
            See all {DEMONYM[name(sel)] ?? name(sel)} accommodation
          </Link>
        </div>
      )}

      {feature && (
        <div className="mt-10 hidden gap-14 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Links: left on desktop */}
          <div className="order-2 self-start lg:order-1">
          <ul className="divide-y divide-line border-y border-line">
            {list.map((l) => {
              const on = l.slug === feature.slug;
              return (
                <li key={l.slug}>
                  <Link
                    href={`/lodges/${l.slug}`}
                    onMouseEnter={() => setActive(l.slug)}
                    onFocus={() => setActive(l.slug)}
                    aria-current={on ? "true" : undefined}
                    className="group flex items-center gap-5 py-4"
                  >
                    <span className="relative h-[76px] w-[96px] shrink-0 overflow-hidden rounded-[2px]">
                      <Image src={l.thumb} alt="" fill sizes="96px" className="object-cover" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] uppercase tracking-[0.14em] text-gold-dark">{l.area}</span>
                      <span className={`block font-serif text-[24px] leading-tight text-ink ${on ? "underline decoration-1 underline-offset-4" : "group-hover:underline group-hover:underline-offset-4"}`}>{l.name}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href={`/lodges/country/${sel}`} className="mt-6 inline-flex min-h-[48px] items-center rounded-[2px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink">
            See all {DEMONYM[name(sel)] ?? name(sel)} accommodation
          </Link>
          </div>

          {/* Photo: right on desktop, follows the hovered lodge */}
          <Link href={`/lodges/${feature.slug}`} aria-label={`${feature.name}, ${feature.area}`} className="group order-1 block self-start lg:sticky lg:top-24 lg:order-2">
            <span className="relative block h-[320px] overflow-hidden rounded-[2px] md:h-[460px]">
              {list.map((l) => (
                <Image
                  key={l.slug}
                  src={l.image}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className={`object-cover transition-[opacity,transform] duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${l.slug === feature.slug ? "opacity-100" : "opacity-0"}`}
                />
              ))}
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
