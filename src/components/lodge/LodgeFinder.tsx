"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type FinderLodge = { slug: string; name: string; area: string; country: string; image: string; thumb: string; line: string; featured?: boolean };

const ALL = "all";
const SHOW = 8;

// Country tabs (kept in the URL as ?country=) switching a feature lodge and a list of the others.
export default function LodgeFinder({ lodges, countries, initial = ALL }: { lodges: FinderLodge[]; countries: string[]; initial?: string }) {
  const tabs = [ALL, ...countries.map((c) => c.toLowerCase())];
  const [sel, setSel] = useState(tabs.includes(initial) ? initial : ALL);
  const [expanded, setExpanded] = useState(false);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const name = (t: string) => (t === ALL ? "All" : countries.find((c) => c.toLowerCase() === t) ?? t);
  const choose = (t: string, focus = false) => {
    setSel(t);
    setExpanded(false);
    const url = new URL(window.location.href);
    if (t === ALL) url.searchParams.delete("country");
    else url.searchParams.set("country", t);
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

  const list = sel === ALL ? lodges : lodges.filter((l) => l.country.toLowerCase() === sel);
  const feature = list.find((l) => l.featured) ?? list[0];
  const rest = list.filter((l) => l !== feature);
  const shown = sel === ALL && !expanded ? rest.slice(0, SHOW) : rest;
  const count = `${list.length} ${list.length === 1 ? "place" : "places"} ${sel === ALL ? "across East Africa" : `in ${name(sel)}`}`;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="find-title" className="font-serif text-[clamp(40px,4.2vw,58px)] font-medium leading-[1.05] text-ink">
          <span className="block">Find</span>
          <span className="script-line block">your place</span>
        </h2>
        <p className="text-[16px] text-stone" aria-live="polite">{count}</p>
      </div>

      <div role="group" aria-label="Country" onKeyDown={onKey} className="no-scrollbar -mx-[6vw] mt-8 flex gap-8 overflow-x-auto border-b border-line px-[6vw] sm:mx-0 sm:px-0">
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
      </div>

      {feature && (
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14">
          <Link href={`/lodges/${feature.slug}`} className="group block">
            <span className="relative block h-[320px] overflow-hidden rounded-[4px] md:h-[460px]">
              <Image src={feature.image} alt="" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
            </span>
            <span className="mt-5 block text-[13px] uppercase tracking-[0.14em] text-gold-dark">{feature.area} · {feature.country}</span>
            <span className="mt-1 block font-serif text-[38px] leading-tight text-ink">{feature.name}</span>
            <span className="mt-2 block max-w-[560px] text-[16px] font-light leading-[1.7] text-body">{feature.line}</span>
            <span className="mt-4 inline-flex items-center gap-2 text-[15px] text-ink underline decoration-gold-light decoration-1 underline-offset-[6px] group-hover:decoration-ink">
              Discover the lodge <ArrowRight aria-hidden size={16} strokeWidth={1.5} className="transition-transform group-hover:translate-x-1" />
            </span>
          </Link>

          {rest.length > 0 && (
            <div>
              <ul className="divide-y divide-line border-y border-line">
                {shown.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/lodges/${l.slug}`} className="group flex items-center gap-5 py-4">
                      <span className="relative h-[76px] w-[96px] shrink-0 overflow-hidden rounded-[3px]">
                        <Image src={l.thumb} alt="" fill sizes="96px" className="object-cover" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[12px] uppercase tracking-[0.14em] text-gold-dark">{l.area}{sel === ALL ? ` · ${l.country}` : ""}</span>
                        <span className="block font-serif text-[24px] leading-tight text-ink group-hover:underline group-hover:underline-offset-4">{l.name}</span>
                        <span className="block truncate text-[14px] font-light text-stone">{l.line}</span>
                      </span>
                      <ArrowRight aria-hidden size={18} strokeWidth={1.5} className="shrink-0 text-ink transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
              {shown.length < rest.length && (
                <button type="button" onClick={() => setExpanded(true)} className="mt-6 inline-flex min-h-[48px] items-center rounded-[4px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink">
                  Show all {list.length}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
