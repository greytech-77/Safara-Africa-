"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ItineraryCard } from "@/content/itineraries";
import { COMFORT_PARAM, tierFromParam, type Tier } from "@/content/itinerary-core";
import ItineraryCardView from "./itinerary/ItineraryCardView";

// /tours: the main buttons (All | Safari & Beach | Honeymoon | Luxury | Mid-range), then experience, length, month,
// country and a sort. Every filter is kept in the address
// (?style=honeymoon or ?comfort=luxury, &experience=hot-air-balloon&length=4-7&month=july&country=kenya&sort=price),
// so a filtered list survives a refresh, the back button and a shared link. Luxury and Mid-range use ?comfort=, the
// same as the tour pages, so a tour opened from them starts at that level. Older ?type=, ?travelling= and ?category=
// links still land on the right list.
type Main = "" | "safari-beach" | "honeymoon" | "luxury" | "midrange";
const MAIN: { key: Exclude<Main, "">; label: string }[] = [
  { key: "safari-beach", label: "Safari & Beach" },
  { key: "honeymoon", label: "Honeymoon" },
  { key: "luxury", label: "Luxury" },
  { key: "midrange", label: "Mid-range" },
];
const LENGTHS: { key: string; label: string; test: (d: number) => boolean }[] = [
  { key: "1-3", label: "1-3 days", test: (d) => d <= 3 },
  { key: "4-7", label: "4-7 days", test: (d) => d >= 4 && d <= 7 },
  { key: "8-11", label: "8-11 days", test: (d) => d >= 8 && d <= 11 },
  { key: "12-plus", label: "12+ days", test: (d) => d >= 12 },
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SORTS = [
  { key: "", label: "Recommended" },
  { key: "price", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "length", label: "Length: short to long" },
  { key: "length-desc", label: "Length: long to short" },
];
// what older links asked for (?category=, ?type=, ?travelling=), in today's filters
const LEGACY: Record<string, Partial<Filters>> = {
  Safari: { exp: "game-drives" }, "Safari & Beach": { main: "safari-beach" }, Beach: { exp: "zanzibar-and-ocean" }, Zanzibar: { exp: "zanzibar-and-ocean" },
  Honeymoon: { main: "honeymoon" }, Family: { exp: "family" },
  wildlife: { exp: "game-drives" }, migration: { exp: "migration" }, "safari-beach": { main: "safari-beach" }, gorillas: { exp: "gorillas" },
  beach: { exp: "zanzibar-and-ocean" }, couples: { main: "honeymoon" }, family: { exp: "family" }, friends: { exp: "friends" },
};

type Filters = { main: Main; exp: string; length: string; month: number; country: string; sort: string };
const NONE: Filters = { main: "", exp: "", length: "", month: 0, country: "", sort: "" };

function read(search: string, countries: string[], exps: string[]): Filters {
  const p = new URLSearchParams(search);
  const old = (k: string) => LEGACY[p.get(k) ?? ""] ?? {};
  // older ?experience= values (wildlife, beach…) too
  const f: Filters = { ...NONE, ...old("category"), ...old("type"), ...old("travelling"), ...old("experience") };
  const style = p.get("style");
  if (style === "safari-beach" || style === "honeymoon") f.main = style;
  const comfort = tierFromParam(p.get("comfort"));
  if (comfort === "luxury" || comfort === "midrange") f.main = comfort;
  const exp = p.get("experience");
  if (exp && exps.includes(exp)) f.exp = exp;
  if (f.exp && !exps.includes(f.exp)) f.exp = "";
  const length = p.get("length");
  if (LENGTHS.some((l) => l.key === length)) f.length = length!;
  const month = MONTHS.findIndex((m) => m.toLowerCase() === p.get("month")?.toLowerCase());
  if (month >= 0) f.month = month + 1;
  const country = countries.find((c) => c.toLowerCase() === p.get("country")?.toLowerCase());
  if (country) f.country = country;
  const sort = p.get("sort");
  if (SORTS.some((s) => s.key === sort)) f.sort = sort!;
  return f;
}
function write(f: Filters) {
  const url = new URL(window.location.href);
  for (const k of ["category", "type", "travelling", "style", "comfort", "experience", "length", "month", "country", "sort"]) url.searchParams.delete(k);
  if (f.main === "luxury" || f.main === "midrange") url.searchParams.set("comfort", COMFORT_PARAM[f.main]!);
  else if (f.main) url.searchParams.set("style", f.main);
  if (f.exp) url.searchParams.set("experience", f.exp);
  if (f.length) url.searchParams.set("length", f.length);
  if (f.month) url.searchParams.set("month", MONTHS[f.month - 1].toLowerCase());
  if (f.country) url.searchParams.set("country", f.country.toLowerCase());
  if (f.sort) url.searchParams.set("sort", f.sort);
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
}

const sel = "min-h-[44px] max-w-full border-b border-ink/25 bg-transparent py-2 pr-6 text-[16px] focus:border-ochre focus:outline-none";
const pill = (on: boolean) => `min-h-[44px] px-4 py-2 text-[15px] transition-colors rounded-[2px] ${on ? "border border-ink bg-ink text-linen" : "border border-line-strong text-ink hover:border-ink"}`;

// experiences: the Experience dropdown (the experiences, then Family and Friends), from the /tours page
export default function TourFilter({ cards, experiences }: { cards: ItineraryCard[]; experiences: { key: string; label: string }[] }) {
  const exps = useMemo(() => experiences.filter((e) => cards.some((c) => c.experiences.includes(e.key))), [cards, experiences]);
  const expKeys = useMemo(() => exps.map((e) => e.key), [exps]);
  const countries = useMemo(() => [...new Set(cards.map((c) => c.country))], [cards]);
  const [f, setF] = useState<Filters>(NONE);
  const ready = useRef(false);

  // read the address on load and when the back or forward button lands on this page again
  useEffect(() => {
    const load = () => setF(read(window.location.search, countries, expKeys));
    load();
    window.addEventListener("popstate", load);
    return () => window.removeEventListener("popstate", load);
  }, [countries, expKeys]);
  // then keep the address in step (not on the very first render, before the address has been read)
  useEffect(() => { if (ready.current) write(f); else ready.current = true; }, [f]);

  const set = useCallback(<K extends keyof Filters>(k: K, v: Filters[K]) => setF((x) => ({ ...x, [k]: v })), []);
  const active = f.main || f.exp || f.length || f.month || f.country;
  // Luxury and Mid-range: the comfort level the cards lead with and open the trip at
  const comfort: Tier | "" = f.main === "luxury" || f.main === "midrange" ? f.main : "";

  // the price a card leads with: the chosen comfort level's own price, else its lowest
  const priceOf = useCallback((c: ItineraryCard) => (comfort ? c.levels.find((l) => l.tier === comfort)?.price ?? null : c.from), [comfort]);
  const list = useMemo(() => {
    const out = cards.filter((c) =>
      (f.main !== "safari-beach" || c.safariBeach) &&
      (f.main !== "honeymoon" || c.groups.includes("honeymoon")) &&
      (!comfort || c.levels.some((l) => l.tier === comfort)) &&
      (!f.exp || c.experiences.includes(f.exp)) &&
      (!f.length || LENGTHS.find((l) => l.key === f.length)!.test(c.days)) &&
      (!f.month || !c.months.length || c.months.includes(f.month)) &&
      (!f.country || c.country === f.country));
    // trips without a price always go last
    const byPrice = (dir: 1 | -1) => (a: ItineraryCard, b: ItineraryCard) => {
      const pa = priceOf(a), pb = priceOf(b);
      return Number(pa === null) - Number(pb === null) || (pa !== null && pb !== null ? (pa - pb) * dir : 0) || a.days - b.days;
    };
    if (f.sort === "price") return out.sort(byPrice(1));
    if (f.sort === "price-desc") return out.sort(byPrice(-1));
    if (f.sort === "length") return out.sort((a, b) => a.days - b.days || byPrice(1)(a, b));
    if (f.sort === "length-desc") return out.sort((a, b) => b.days - a.days || byPrice(1)(a, b));
    return out.sort((a, b) => Number(priceOf(a) === null) - Number(priceOf(b) === null)); // as listed, priced trips first
  }, [cards, f, priceOf]);

  const clear = () => setF((x) => ({ ...NONE, sort: x.sort }));
  const count = `${list.length} ${list.length === 1 ? "journey" : "journeys"}`;

  return (
    <>
      <div role="group" aria-label="Show" className="mb-6 flex flex-wrap justify-center gap-2">
        <button type="button" aria-pressed={!f.main} onClick={() => set("main", "")} className={pill(!f.main)}>All</button>
        {MAIN.map((t) => (
          <button key={t.key} type="button" aria-pressed={f.main === t.key} onClick={() => set("main", f.main === t.key ? "" : t.key)} className={pill(f.main === t.key)}>{t.label}</button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <select aria-label="Experience" className={sel} value={f.exp} onChange={(e) => set("exp", e.target.value)}>
          <option value="">Any experience</option>
          {exps.map((e) => <option key={e.key} value={e.key}>{e.label}</option>)}
        </select>
        <select aria-label="Length" className={sel} value={f.length} onChange={(e) => set("length", e.target.value)}>
          <option value="">Any length</option>
          {LENGTHS.map((l) => <option key={l.key} value={l.key}>{l.label}</option>)}
        </select>
        <select aria-label="Travel month" className={sel} value={f.month} onChange={(e) => set("month", +e.target.value)}>
          <option value={0}>Any month</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        {countries.length > 1 && (
          <select aria-label="Country" className={sel} value={f.country} onChange={(e) => set("country", e.target.value)}>
            <option value="">All countries</option>
            {countries.map((c) => <option key={c}>{c}</option>)}
          </select>
        )}
        <select aria-label="Sort by" className={sel} value={f.sort} onChange={(e) => set("sort", e.target.value)}>
          {SORTS.map((s) => <option key={s.key} value={s.key}>{`Sort: ${s.label}`}</option>)}
        </select>
      </div>
      <div className="mb-10 flex min-h-[44px] flex-wrap items-center justify-center gap-x-5 gap-y-1">
        <p className="text-sm text-stone" aria-live="polite">{count}</p>
        {active && (
          <button type="button" onClick={clear} className="min-h-[44px] text-[14px] text-ink underline decoration-gold-light underline-offset-4 transition-colors hover:decoration-ink">Clear filters</button>
        )}
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((c) => <li key={c.slug} className="flex"><ItineraryCardView c={c} comfort={comfort || undefined} /></li>)}
      </ul>
      {list.length === 0 && (
        <div className="mx-auto max-w-[560px] py-16 text-center">
          <p className="font-serif text-[26px] leading-tight text-ink">No journeys match all of these filters</p>
          <p className="mt-3 text-[16px] leading-[1.6] text-body">Try removing one of them, or tell us what you have in mind: every trip can be changed, and we can design one from scratch.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={clear} className="btn-secondary">Clear filters</button>
            <Link href="/contact" className="btn-primary">Plan your journey</Link>
          </div>
        </div>
      )}
    </>
  );
}
