"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import type { SearchItem } from "@/content/nav";

// Full-screen search over journeys, destinations, lodges, journal posts and travel styles.
export default function SearchOverlay({ items, open, onClose }: { items: SearchItem[]; open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!open) return;
    setQ("");
    setSel(0);
    setTimeout(() => input.current?.focus(), 30);
  }, [open]);

  const results = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return items.filter((it) => words.every((w) => `${it.label} ${it.meta ?? ""} ${it.kind}`.toLowerCase().includes(w))).slice(0, 10);
  }, [q, items]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, results.length - 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
    else if (e.key === "Enter" && results[sel]) { router.push(results[sel].href); onClose(); }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      inert={!open}
      onKeyDown={onKey}
      className={`fixed inset-0 z-[1100] overflow-y-auto bg-white text-ink transition-[opacity,visibility] duration-[250ms] ${open ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      <div className="container-x max-w-3xl pt-8 sm:pt-16">
        <div className="flex justify-end">
          <button onClick={onClose} aria-label="Close search" className="p-2 hover:text-ochre"><X size={28} /></button>
        </div>
        <label className="mt-6 flex items-center gap-4 border-b border-ink/30 pb-3 focus-within:border-ochre">
          <Search size={26} aria-hidden className="shrink-0 text-stone" />
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            placeholder="Search journeys, parks, lodges…"
            aria-label="Search the site"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[sel] ? `sr-${sel}` : undefined}
            className="w-full bg-transparent text-2xl font-light outline-none placeholder:text-stone/60 sm:text-4xl"
          />
        </label>
        <ul id="search-results" role="listbox" className="mt-6 pb-16">
          {results.map((r, i) => (
            <li key={r.href} id={`sr-${i}`} role="option" aria-selected={i === sel}>
              <Link href={r.href} onClick={onClose} onMouseEnter={() => setSel(i)} className={`flex items-baseline justify-between gap-6 border-b border-line py-4 ${i === sel ? "text-ochre" : ""}`}>
                <span className="font-serif text-xl">{r.label}</span>
                <span className="shrink-0 text-right text-[12px] uppercase tracking-[0.14em] text-stone">{r.kind}{r.meta ? ` · ${r.meta}` : ""}</span>
              </Link>
            </li>
          ))}
          {q.trim() && !results.length && <li className="py-6 text-stone">No matches. Try a park, a trip length or a lodge name.</li>}
        </ul>
      </div>
    </div>
  );
}
