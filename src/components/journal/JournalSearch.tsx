"use client";
import { useRef } from "react";
import { setQuery, useQuery } from "./searchStore";
import { track } from "@/lib/track";

// Hero search: filters the "Browse by topic" grid below as you type, and scrolls to it on submit.
export default function JournalSearch({ popular }: { popular: { label: string; query: string }[] }) {
  const q = useQuery();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = (value: string) => {
    setQuery(value);
    document.getElementById("browse")?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (value.trim()) track("search", { query: value.trim() });
  };

  return (
    <form
      role="search"
      onSubmit={(e) => { e.preventDefault(); go(q); }}
      className="flex min-w-[280px] flex-[0_1_440px] flex-col gap-3"
    >
      <label htmlFor="journal-q" className="text-[12px] tracking-[0.14em] text-[#c3cad4]">WHAT DO YOU WANT TO KNOW?</label>
      <div className="flex bg-white">
        <input
          id="journal-q"
          type="search"
          value={q}
          onChange={(e) => {
            setQuery(e.target.value);
            if (timer.current) clearTimeout(timer.current);
            const v = e.target.value.trim();
            if (v) timer.current = setTimeout(() => track("search", { query: v }), 800);
          }}
          placeholder="e.g. how much does a safari cost?"
          className="min-h-[52px] min-w-0 flex-1 border-0 px-4 text-[14px] text-ink outline-none placeholder:text-[#6b665e]"
        />
        <button type="submit" aria-label="Search the journal" className="grid w-14 place-items-center bg-[#FAF7F2] text-ink transition-colors hover:bg-[#F1EADF]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#c3cad4]">
        Popular:
        {popular.map((p) => (
          <button key={p.label} type="button" onClick={() => go(p.query)} className="min-h-[32px] border-b border-[#c99a5b] text-[#e8ebef] transition-colors hover:text-white">
            {p.label}
          </button>
        ))}
      </div>
    </form>
  );
}
