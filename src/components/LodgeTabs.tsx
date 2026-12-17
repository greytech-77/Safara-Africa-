"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { StripLodge } from "@/components/detail/LodgeStrip";

// Home page "Handpicked camps and lodges": country tabs, then one row of four lodges for the chosen country.
// Photos keep the 300 x 350 shape of the first card in the old strip (Four Seasons Safari Lodge Serengeti).
export default function LodgeTabs({ title, intro, countries }: { title: React.ReactNode; intro?: string; countries: { name: string; lodges: StripLodge[] }[] }) {
  const [active, setActive] = useState(countries[0]?.name);
  const current = countries.find((c) => c.name === active) ?? countries[0];

  return (
    <section aria-labelledby="home-lodges-title" className="border-y border-line bg-linen py-12 lg:py-16">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-3xl">
            <h2 id="home-lodges-title" className="font-serif text-[30px] font-normal leading-[1.1] text-ink md:text-[48px]">{title}</h2>
            {intro && <p className="mt-5 text-lg leading-8 text-ink/70">{intro}</p>}
          </div>
        </div>

        <div role="tablist" aria-label="Choose a country" className="no-scrollbar mt-8 flex gap-8 overflow-x-auto border-b border-ink/10">
          {countries.map((c) => {
            const on = c.name === current?.name;
            return (
              <button key={c.name} type="button" role="tab" id={`lodge-tab-${c.name}`} aria-selected={on} aria-controls="lodge-panel" onClick={() => setActive(c.name)}
                className={`-mb-px min-h-[44px] shrink-0 border-b-2 pb-3 pt-2 text-[15px] font-medium transition-colors ${on ? "border-ochre text-ink" : "border-transparent text-ink/60 hover:text-ink"}`}>
                {c.name}
              </button>
            );
          })}
        </div>

        <ul id="lodge-panel" role="tabpanel" aria-labelledby={`lodge-tab-${current?.name}`} className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-x-8">
          {current?.lodges.slice(0, 4).map((l) => (
            <li key={l.slug}>
              <Link href={`/lodges/${l.slug}`} className="group block outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ochre">
                <span className="relative block aspect-[6/7] w-full overflow-hidden bg-tint">
                  <Image src={l.image} alt={l.name} fill quality={90} sizes="(min-width:1024px) 300px, 50vw" className="object-cover" />
                </span>
                <span className="mt-4 block text-[13px] uppercase tracking-[0.12em] text-stone">{l.location}</span>
                <span className="mt-1.5 inline-block border-b border-transparent font-serif text-[22px] leading-tight text-ink transition-colors duration-300 group-hover:border-ink/60 group-hover:text-ochre-dark md:text-[24px]">{l.name}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex justify-center">
          <Link href="/lodges" className="inline-flex items-center gap-2 rounded-[2px] border border-accent bg-accent px-7 py-3.5 text-[14px] font-medium text-white transition-colors duration-[250ms] hover:border-ochre-dark hover:bg-ochre-dark">
            View all accommodations
          </Link>
        </div>
      </div>
    </section>
  );
}
