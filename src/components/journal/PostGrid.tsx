"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { PostCard } from "@/content/journal";
import { useQuery, setQuery } from "./searchStore";

const PAGE = 8;
const slug = (s: string) => s.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Article cards with topic chips (synced to ?topic=), search from the hero, and "Load more".
// With `lockedTopic` (category pages) the chips link to the other topic pages instead.
export default function PostGrid({ cards, topics, lockedTopic }: { cards: PostCard[]; topics: string[]; lockedTopic?: string }) {
  const [topic, setTopic] = useState(lockedTopic ?? "All");
  const [shown, setShown] = useState(PAGE);
  const q = useQuery().trim().toLowerCase();

  // read ?topic= on load, and keep the address bar in sync
  useEffect(() => {
    if (lockedTopic) return;
    const t = new URLSearchParams(window.location.search).get("topic");
    const match = topics.find((x) => slug(x) === t);
    if (match) setTopic(match);
  }, [lockedTopic, topics]);

  const pick = (t: string) => {
    setTopic(t);
    setShown(PAGE);
    const url = new URL(window.location.href);
    if (t === "All") url.searchParams.delete("topic");
    else url.searchParams.set("topic", slug(t));
    window.history.replaceState(null, "", url);
  };

  const filtered = useMemo(() => {
    const words = q.split(/\s+/).filter((w) => w.length > 2 && !["how", "the", "much", "does", "what", "and", "for", "you", "need"].includes(w));
    return cards.filter((c) => {
      if (topic !== "All" && c.category !== topic) return false;
      if (!q) return true;
      const hay = `${c.title} ${c.excerpt} ${c.category} ${c.tags.join(" ")}`.toLowerCase();
      return words.length ? words.every((w) => hay.includes(w.replace(/s$/, ""))) : hay.includes(q);
    });
  }, [cards, topic, q]);

  useEffect(() => setShown(PAGE), [q]);

  const chip = (on: boolean) =>
    `min-h-[44px] px-[18px] py-3 text-[13px] transition-colors ${on ? "border border-ink bg-ink text-linen" : "border border-line-strong bg-white text-ink hover:border-ink"}`;

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <h2 className="font-serif text-[34px] font-medium leading-tight md:text-[44px]">
          {lockedTopic ? <>All <em className="not-italic">{lockedTopic}</em> guides</> : <>Browse by <em className="not-italic">topic</em></>}
        </h2>
        <div role="group" aria-label="Filter articles by topic" className="flex flex-wrap gap-2">
          {["All", ...topics].map((t) =>
            lockedTopic ? (
              <Link key={t} href={t === "All" ? "/journal" : `/journal/topic/${slug(t)}`} aria-current={t === lockedTopic ? "page" : undefined} className={`${chip(t === lockedTopic)} inline-flex items-center`}>{t}</Link>
            ) : (
              <button key={t} type="button" aria-pressed={topic === t} onClick={() => pick(t)} className={chip(topic === t)}>{t}</button>
            ),
          )}
        </div>
      </div>

      {q && (
        <p className="mb-6 text-[14px] text-[#4a4f57]" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"} for “{q}” ·{" "}
          <button type="button" onClick={() => setQuery("")} className="font-semibold text-[#8A6532] underline-offset-4 hover:underline">Clear search</button>
        </p>
      )}
      {!q && <p className="sr-only" aria-live="polite">{filtered.length} articles shown</p>}

      {filtered.length === 0 ? (
        <p className="py-10 text-[15px] text-[#4a4f57]">No articles match yet. <Link href="/contact" className="font-semibold text-[#8A6532] underline underline-offset-4">Ask our team</Link>, we answer every question.</p>
      ) : (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-x-7 gap-y-10">
          {filtered.slice(0, shown).map((c) => (
            <li key={c.slug}>
              <Link href={`/journal/${c.slug}`} className="group flex flex-col gap-3 text-ink">
                <div className="relative h-[220px] overflow-hidden bg-[#e6dfd3]">
                  <Image src={c.image} alt={c.alt} fill sizes="(min-width:1280px) 400px, (min-width:640px) 50vw, 100vw" quality={80} className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
                  <span className="absolute left-3.5 top-3.5 bg-white px-2.5 py-1.5 text-[11px] font-semibold tracking-[0.1em]">{c.category.toUpperCase()}</span>
                </div>
                <span className="text-[12px] text-[#6b665e]">{c.meta}</span>
                <span className="font-serif text-[26px] font-medium leading-[1.15] transition-colors group-hover:text-[#8A6532]">{c.title}</span>
                <span className="text-[14px] leading-relaxed text-[#4a4f57]">{c.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {filtered.length > shown && (
        <div className="mt-12 flex justify-center">
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="min-h-[48px] border border-line-strong bg-white px-7 py-3.5 text-[13px] tracking-[0.06em] transition-colors hover:border-ink">
            Load more articles
          </button>
        </div>
      )}
    </>
  );
}
