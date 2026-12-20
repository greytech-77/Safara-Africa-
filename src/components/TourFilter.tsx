"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ItineraryCard } from "@/content/itineraries";
import ItineraryCardView from "./itinerary/ItineraryCardView";

// Itineraries index: filter by trip type (?category=), length, travel month and country.
const lengths: [string, (c: ItineraryCard) => boolean][] = [
  ["Any length", () => true], ["1-3 days", (c) => c.days <= 3], ["4-7 days", (c) => c.days >= 4 && c.days <= 7], ["8-11 days", (c) => c.days >= 8 && c.days <= 11], ["12+ days", (c) => c.days >= 12],
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const sel = "min-h-[44px] border-b border-ink/25 bg-transparent py-2 pr-6 text-[16px] focus:border-ochre focus:outline-none";

export default function TourFilter({ cards }: { cards: ItineraryCard[] }) {
  const categories = useMemo(() => ["All", ...new Set(cards.map((c) => c.category))], [cards]);
  const countries = useMemo(() => ["All countries", ...new Set(cards.map((c) => c.country))], [cards]);
  const [cat, setCat] = useState("All");
  const [len, setLen] = useState(0);
  const [month, setMonth] = useState(0); // 0 = any
  const [country, setCountry] = useState("All countries");

  // ?category= from breadcrumbs on itinerary pages; ?country= from the country pages
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("category");
    if (q && categories.includes(q)) setCat(q);
    const c = params.get("country");
    const match = countries.find((x) => x.toLowerCase() === c?.toLowerCase());
    if (match) setCountry(match);
  }, [categories, countries]);

  const pick = (c: string) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", c);
    window.history.replaceState(null, "", url);
  };

  const list = useMemo(
    () => cards.filter((c) => (cat === "All" || c.category === cat) && lengths[len][1](c) && (!month || !c.months.length || c.months.includes(month)) && (country === "All countries" || c.country === country)),
    [cards, cat, len, month, country],
  );

  return (
    <>
      <div role="group" aria-label="Trip type" className="mb-6 flex flex-wrap justify-center gap-2">
        {categories.map((t) => (
          <button key={t} type="button" aria-pressed={cat === t} onClick={() => pick(t)} className={`min-h-[44px] px-4 py-2 text-[15px] transition-colors rounded-[2px] ${cat === t ? "border border-ink bg-ink text-linen" : "border border-line-strong text-ink hover:border-ink"}`}>{t}</button>
        ))}
      </div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-6">
        <select aria-label="Length" className={sel} value={len} onChange={(e) => setLen(+e.target.value)}>{lengths.map(([l], i) => <option key={l} value={i}>{l}</option>)}</select>
        <select aria-label="Travel month" className={sel} value={month} onChange={(e) => setMonth(+e.target.value)}>
          <option value={0}>Any month</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
        {countries.length > 2 && <select aria-label="Country" className={sel} value={country} onChange={(e) => setCountry(e.target.value)}>{countries.map((c) => <option key={c}>{c}</option>)}</select>}
        <p className="text-sm text-stone" aria-live="polite">{list.length} {list.length === 1 ? "journey" : "journeys"}</p>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((c) => <li key={c.slug} className="flex"><ItineraryCardView c={c} /></li>)}
      </ul>
      {list.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-[17px] text-body">No trips match those filters. Tell us what you have in mind and we will design one.</p>
          <Link href="/contact" className="btn-primary mt-6">Plan your journey</Link>
        </div>
      )}
    </>
  );
}
