"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ItineraryCard } from "@/content/itineraries";
import { COMFORT_PARAM, TIER_LABEL, TRAVELLERS, TRIP_TYPES, tierFromParam, type Tier, type Traveller, type TripType } from "@/content/itinerary-core";
import ItineraryCardView from "./itinerary/ItineraryCardView";

// /tours: trip type buttons, then comfort, travelling as, length, month and country, and a sort.
// Every filter is kept in the address (?type=wildlife&comfort=luxury&travelling=family&length=4-7&month=july&country=kenya&sort=price),
// so a filtered list survives a refresh, the back button and a shared link. Old ?category= links still land on the right list.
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
// the trip types older links used (?category=Safari and so on)
const LEGACY: Record<string, Partial<Filters>> = {
  Safari: { type: "wildlife" }, "Safari & Beach": { type: "safari-beach" }, Kilimanjaro: { type: "treks" }, Trekking: { type: "treks" },
  Beach: { type: "beach" }, Zanzibar: { type: "beach" }, Honeymoon: { who: "couples" }, Family: { who: "family" },
};

type Filters = { type: TripType | ""; comfort: Tier | ""; who: Traveller | ""; length: string; month: number; country: string; sort: string };
const NONE: Filters = { type: "", comfort: "", who: "", length: "", month: 0, country: "", sort: "" };

function read(search: string, countries: string[]): Filters {
  const p = new URLSearchParams(search);
  const f: Filters = { ...NONE, ...LEGACY[p.get("category") ?? ""] };
  const type = p.get("type");
  if (TRIP_TYPES.some((t) => t.key === type)) f.type = type as TripType;
  const comfort = tierFromParam(p.get("comfort"));
  if (comfort) f.comfort = comfort;
  const who = p.get("travelling");
  if (TRAVELLERS.some((t) => t.key === who)) f.who = who as Traveller;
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
  for (const k of ["category", "type", "comfort", "travelling", "length", "month", "country", "sort"]) url.searchParams.delete(k);
  if (f.type) url.searchParams.set("type", f.type);
  if (f.comfort) url.searchParams.set("comfort", COMFORT_PARAM[f.comfort] ?? f.comfort);
  if (f.who) url.searchParams.set("travelling", f.who);
  if (f.length) url.searchParams.set("length", f.length);
  if (f.month) url.searchParams.set("month", MONTHS[f.month - 1].toLowerCase());
  if (f.country) url.searchParams.set("country", f.country.toLowerCase());
  if (f.sort) url.searchParams.set("sort", f.sort);
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
}

const sel = "min-h-[44px] max-w-full border-b border-ink/25 bg-transparent py-2 pr-6 text-[16px] focus:border-ochre focus:outline-none";
const pill = (on: boolean) => `min-h-[44px] px-4 py-2 text-[15px] transition-colors rounded-[2px] ${on ? "border border-ink bg-ink text-linen" : "border border-line-strong text-ink hover:border-ink"}`;

export default function TourFilter({ cards }: { cards: ItineraryCard[] }) {
  const types = useMemo(() => TRIP_TYPES.filter((t) => cards.some((c) => c.tripType === t.key)), [cards]);
  const countries = useMemo(() => [...new Set(cards.map((c) => c.country))], [cards]);
  const [f, setF] = useState<Filters>(NONE);
  const ready = useRef(false);

  // read the address on load and when the back or forward button lands on this page again
  useEffect(() => {
    const load = () => setF(read(window.location.search, countries));
    load();
    window.addEventListener("popstate", load);
    return () => window.removeEventListener("popstate", load);
  }, [countries]);
  // then keep the address in step (not on the very first render, before the address has been read)
  useEffect(() => { if (ready.current) write(f); else ready.current = true; }, [f]);

  const set = useCallback(<K extends keyof Filters>(k: K, v: Filters[K]) => setF((x) => ({ ...x, [k]: v })), []);
  const active = f.type || f.comfort || f.who || f.length || f.month || f.country;

  // the price a card leads with: the chosen comfort level's own price, else its lowest
  const priceOf = useCallback((c: ItineraryCard) => (f.comfort ? c.levels.find((l) => l.tier === f.comfort)?.price ?? null : c.from), [f.comfort]);
  const list = useMemo(() => {
    const out = cards.filter((c) =>
      (!f.type || c.tripType === f.type) &&
      (!f.comfort || c.levels.some((l) => l.tier === f.comfort)) &&
      (!f.who || c.travellers.includes(f.who)) &&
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
      <div role="group" aria-label="Trip type" className="mb-6 flex flex-wrap justify-center gap-2">
        <button type="button" aria-pressed={!f.type} onClick={() => set("type", "")} className={pill(!f.type)}>All</button>
        {types.map((t) => (
          <button key={t.key} type="button" aria-pressed={f.type === t.key} onClick={() => set("type", f.type === t.key ? "" : t.key)} className={pill(f.type === t.key)}>{t.label}</button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <select aria-label="Comfort" className={sel} value={f.comfort} onChange={(e) => set("comfort", e.target.value as Tier | "")}>
          <option value="">Any comfort</option>
          {(["midrange", "luxury"] as Tier[]).map((t) => <option key={t} value={t}>{TIER_LABEL[t]}</option>)}
        </select>
        <select aria-label="Travelling as" className={sel} value={f.who} onChange={(e) => set("who", e.target.value as Traveller | "")}>
          <option value="">Travelling as anyone</option>
          {TRAVELLERS.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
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
        {list.map((c) => <li key={c.slug} className="flex"><ItineraryCardView c={c} comfort={f.comfort || undefined} /></li>)}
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
