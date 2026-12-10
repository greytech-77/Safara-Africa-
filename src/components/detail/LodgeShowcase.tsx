"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LodgeCards, type LodgeTile } from "./Cards";

// Country filters above the lodge grid. The active filter is dark with an ochre bar underneath.
// /lodges?country=kenya opens on that country.
// With `limit` (home page) only that many show, and a button opens /lodges on the same country.
export default function LodgeShowcase({ lodges, countries, limit }: { lodges: LodgeTile[]; countries: string[]; limit?: number }) {
  const [country, setCountry] = useState("All");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("country");
    const match = countries.find((c) => c.toLowerCase() === q?.toLowerCase());
    if (match) setCountry(match);
  }, [countries]);

  const matching = country === "All" ? lodges : lodges.filter((l) => l.country === country);
  const shown = limit ? matching.slice(0, limit) : matching;

  return (
    <>
      <div role="group" aria-label="Filter by country" className="no-scrollbar flex flex-nowrap gap-x-10 overflow-x-auto [&>*]:shrink-0">
        {["All", ...countries].map((c) => {
          const on = c === country;
          return (
            <button key={c} type="button" aria-pressed={on} onClick={() => setCountry(c)}
              className={`relative py-2 text-[1.1rem] font-semibold transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-ochre after:transition-opacity after:duration-500 ${on ? "text-ink after:opacity-100" : "text-stone after:opacity-0 hover:text-ink"}`}>
              {c}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} lodges and camps shown</p>
      <LodgeCards key={country} lodges={shown} className="fade-in mt-10" />
      {limit && matching.length > limit && (
        <div className="mt-12 text-center">
          <Link
            href={country === "All" ? "/lodges" : `/lodges?country=${country.toLowerCase()}`}
            className="inline-flex rounded-full border border-line-strong px-7 py-3 text-[15px] font-medium text-ink transition-colors hover:border-ink"
          >
            Show all {matching.length} {country === "All" ? "" : `${country} `}lodges and camps
          </Link>
        </div>
      )}
    </>
  );
}
