"use client";
import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Minus, Plus, UserRound } from "lucide-react";
import type { TeamMember } from "@/content/team";

const Open = createContext<{ open: string | null; toggle: (slug: string) => void }>({ open: null, toggle: () => {} });

// One person open at a time across all departments. /team#amina-juma scrolls to that person and opens their details.
export function TeamState({ slugs, children }: { slugs: string[]; children: ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  const key = slugs.join();
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(window.location.hash.slice(1));
      if (!key.split(",").includes(slug)) return;
      setOpen(slug);
      document.getElementById(slug)?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [key]);
  return <Open.Provider value={{ open, toggle: (slug) => setOpen((o) => (o === slug ? null : slug)) }}>{children}</Open.Provider>;
}

export function TeamGrid({ people }: { people: TeamMember[] }) {
  const { open, toggle } = useContext(Open);
  return (
    <ul className="grid grid-cols-1 gap-x-[22px] gap-y-9 min-[400px]:grid-cols-2 md:grid-cols-[repeat(auto-fill,minmax(220px,1fr))] lg:grid-cols-[repeat(auto-fill,minmax(180px,1fr))]">
      {people.map((m) => {
        const isOpen = open === m.slug;
        const facts = [m.languages.length > 0 && `Speaks ${m.languages.join(", ")}`, m.since && `With Safara since ${m.since}`].filter(Boolean).join(" · ");
        return (
          <li key={m.slug} id={m.slug} className="relative scroll-mt-4">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${m.slug}-details`}
                onClick={() => toggle(m.slug)}
                className="group block w-full text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <span className="relative block aspect-[4/5] overflow-hidden bg-tint">
                  {m.photo ? (
                    <Image src={m.photo} alt="" fill sizes="(min-width:1024px) 300px, (min-width:400px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                  ) : (
                    <UserRound aria-hidden strokeWidth={0.6} className="absolute inset-0 m-auto size-[45%] text-line-strong" />
                  )}
                </span>
                <span className="mt-4 flex items-start justify-between gap-3">
                  <span className="font-serif text-[24px] font-medium leading-[1.15] text-ink">{m.name}</span>
                  <span aria-hidden className="mt-1 text-gold-dark">{isOpen ? <Minus size={20} strokeWidth={1.25} /> : <Plus size={20} strokeWidth={1.25} />}</span>
                </span>
                <span className="mt-1 block text-[14px] text-stone">{m.role}</span>
              </button>
            </h3>
            {/* the details, over the photo. Clicks pass through to the button, so a second click closes them */}
            <div
              id={`${m.slug}-details`}
              className={`pointer-events-none absolute inset-x-0 top-0 flex aspect-[4/5] flex-col justify-end overflow-hidden bg-[rgba(30,26,21,0.86)] p-4 text-white transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${isOpen ? "visible opacity-100" : "invisible opacity-0"}`}
            >
              <p className="font-serif text-[18px] italic leading-[1.25] max-[399px]:text-[22px] md:max-lg:text-[22px] min-[1400px]:text-[20px]">“{m.quote}”</p>
              {facts && <p className="mt-3 text-[14px] leading-[1.45] text-[#E4D3B4]">{facts}</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
