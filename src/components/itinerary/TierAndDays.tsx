"use client";
import Image from "next/image";
import { Route } from "@/components/Arrow";
import Link from "next/link";
import { BedDouble, Car, ChevronDown, ChevronsDownUp, ChevronsUpDown, CirclePlus, Clock, Footprints, Lightbulb, Plane, Utensils, type LucideIcon } from "lucide-react";
import { useState } from "react";
import { TIER_LABEL, type Itinerary, type Meal, type Stay } from "@/content/itinerary-core";
import { useItinerary } from "./ItineraryState";

// Segmented control: Mid-range / Luxury. With one level only it is a plain label (label), or nothing.
// id: the one beside the top price is the page's main switch (id="comfort"); the day plan links to it.
export function TierSwitch({ full = false, label = false, id }: { full?: boolean; label?: boolean; id?: string }) {
  const { tiers, tier, setTier } = useItinerary();
  if (tiers.length < 2)
    return label && tiers[0] ? (
      <p id={id} className="inline-flex min-h-[44px] items-center rounded-[2px] border border-[#CFCBC4] px-4 text-[14px] text-ink">
        <span className="sr-only">Comfort level: </span>{TIER_LABEL[tiers[0]]}
      </p>
    ) : null;
  return (
    <div id={id} role="group" aria-label="Comfort level" className="flex scroll-mt-[200px] overflow-hidden rounded-[2px] border border-[#CFCBC4]">
      {tiers.map((t) => (
        <button key={t} type="button" aria-pressed={tier === t} onClick={() => setTier(t)}
          className={`min-h-[44px] px-5 text-[14px] ${full ? "flex-1" : ""} transition-colors ${tier === t ? "bg-ink text-linen" : "bg-white text-ink hover:bg-tint"}`}>
          {TIER_LABEL[t]}
        </button>
      ))}
    </div>
  );
}

const MEAL: Record<Meal, string> = { B: "breakfast", L: "lunch", D: "dinner" };
const mealList = (m: Meal[]) => { const s = m.map((x) => MEAL[x]).join(", "); return s.charAt(0).toUpperCase() + s.slice(1); };

type Day = Itinerary["dayPlan"][number];

// One line under a day’s title: what you do, else where you are when the title does not already say so.
function subline(d: Day) {
  if (d.bullets?.length) return d.bullets.join(" · ");
  return d.title.toLowerCase().includes(d.location.toLowerCase()) ? "" : d.location;
}

// The short note on a day is mostly how you travel ("About 2 h from Arusha"), sometimes how the day runs ("A free day at the beach").
function wayOf(text: string): { Icon: LucideIcon; label: string } {
  if (/(?<!balloon )flight/i.test(text)) return { Icon: Plane, label: "Travel" };
  if (/walking/i.test(text)) return { Icon: Footprints, label: "On foot" };
  if (/[0-9] (h|min|km)|transfer/i.test(text)) return { Icon: Car, label: "Travel" };
  return { Icon: Clock, label: "The day" };
}

const Fact = ({ Icon, label, children }: { Icon: LucideIcon; label: string; children: React.ReactNode }) => (
  <div className="flex gap-3">
    <Icon aria-hidden strokeWidth={1.5} className="mt-0.5 size-[18px] shrink-0 text-gold" />
    <div className="min-w-0 flex-1">
      <dt className="text-[13px] leading-snug text-stone">{label}</dt>
      <dd className="mt-0.5 text-[15px] leading-snug text-ink">{children}</dd>
    </div>
  </div>
);

// A tip from the guides, or something you can add to the day.
const Note = ({ Icon, label, children }: { Icon: LucideIcon; label: string; children: React.ReactNode }) => (
  <p className="flex gap-3 text-[15px] leading-[1.6] text-body">
    <Icon aria-hidden strokeWidth={1.5} className="mt-[3px] size-[18px] shrink-0 text-gold" />
    <span><strong className="font-medium text-ink">{label}:</strong> {children}</span>
  </p>
);

// A place to stay, with its photo when we have one. Opens the lodge page when it has one.
function StayCard({ stay, photo }: { stay: Stay; photo: boolean }) {
  const inner = (
    <>
      {photo && stay.image && <span className="relative mb-2 mt-1 block h-[104px] w-full max-w-[280px] overflow-hidden rounded-[2px] bg-tint">
        <Image src={stay.image} alt="" fill sizes="280px" quality={85} className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none" />
      </span>}
      <span className={`font-medium ${stay.url ? "underline decoration-gold-light underline-offset-4 transition-colors group-hover:decoration-ink" : ""}`}>{stay.name}</span>
    </>
  );
  return stay.url ? <Link href={stay.url} className="group block">{inner}</Link> : <div>{inner}</div>;
}

// Day-by-day timeline. A closed day says what you do; an open one adds the story, tips, travel, meals and where you sleep.
export function DayPlan({ days }: { days: Day[] }) {
  const { tiers, tier } = useItinerary();
  const [open, setOpen] = useState<Set<number>>(new Set([0]));
  const all = open.size === days.length;
  const toggle = (i: number) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });

  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6">
        <h2 id="days-title" className="font-serif text-[30px] font-medium leading-tight text-ink md:text-[36px]">Day by day</h2>
        {days.length > 1 && (
          <button type="button" onClick={() => setOpen(all ? new Set() : new Set(days.map((_, i) => i)))} className="flex min-h-[44px] items-center gap-1.5 text-[14px] text-gold-dark underline-offset-4 hover:underline">
            {all ? <ChevronsDownUp aria-hidden strokeWidth={1.5} className="size-4" /> : <ChevronsUpDown aria-hidden strokeWidth={1.5} className="size-4" />}
            {all ? "Close all days" : "Open all days"}
          </button>
        )}
      </div>
      <div className="rounded-[2px] border border-line bg-white">
        {/* the level is chosen beside the top price; this says which one the lodges below are for */}
        {tiers.length > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line px-4 py-3 sm:px-6">
            <p aria-live="polite" className="text-[15px] text-stone">Where you stay at the <strong className="font-medium text-ink">{TIER_LABEL[tier]}</strong> level</p>
            <a href="#comfort" className="flex min-h-[44px] items-center text-[14px] text-gold-dark underline-offset-4 hover:underline">Change level</a>
          </div>
        )}
        <ol className="px-4 sm:px-6">
          {days.map((d, i) => {
            const on = open.has(i);
            const isLast = i === days.length - 1;
            const options = d.stays[tier] ?? [];
            const hasNight = Object.keys(d.stays).length > 0;
            // the photo of a camp shows on the first night there, not again on the next ones
            const before = (i > 0 && days[i - 1].stays[tier]) || [];
            const sub = subline(d);
            const story = d.lead && d.text.startsWith(d.lead) ? d.text.slice(d.lead.length).trim() : d.text;
            return (
              <li key={d.label} className="relative">
                {/* the thread through the day markers */}
                {days.length > 1 && <span aria-hidden className={`absolute left-[21px] w-0.5 bg-line sm:left-[27px] ${i === 0 ? "top-9" : "top-0"} ${isLast ? "h-9" : "bottom-0"}`} />}
                <h3 className="m-0">
                  <button type="button" id={`day-${i}`} aria-expanded={on} aria-controls={`day-panel-${i}`} onClick={() => toggle(i)} className="group flex w-full items-center gap-3 text-left text-ink sm:gap-5">
                    <span className="relative flex w-11 shrink-0 justify-center self-start pt-[14px] sm:w-14">
                      <span className="sr-only">{d.label}: </span>
                      <span aria-hidden className={`grid h-11 min-w-11 place-items-center whitespace-nowrap rounded-full border px-1 font-medium leading-none transition-colors duration-300 ${d.label.startsWith("Days") ? "text-[14px] tracking-tight" : "text-[16px]"} ${on ? "border-gold bg-gold text-white" : "border-line-strong bg-white text-ink group-hover:border-gold group-hover:text-gold"}`}>{d.label.replace(/^Days? /, "")}</span>
                    </span>
                    <span className={`flex min-h-[72px] min-w-0 flex-1 items-center gap-4 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
                      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="font-serif text-[21px] font-medium leading-[1.2] transition-colors group-hover:text-gold-dark md:text-[23px]"><Route text={d.title} /></span>
                        {sub && <span className="text-[14px] leading-snug text-stone">{sub}</span>}
                      </span>
                      <ChevronDown aria-hidden strokeWidth={1.5} className={`size-5 shrink-0 text-gold transition-transform duration-300 motion-reduce:transition-none ${on ? "rotate-180" : ""}`} />
                    </span>
                  </button>
                </h3>
                {/* the row grows from 0 to its full height, so a day slides open */}
                <div id={`day-panel-${i}`} role="region" aria-labelledby={`day-${i}`} inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
                  <div className="overflow-hidden">
                    <div className="grid gap-x-8 gap-y-5 pb-7 pl-14 pt-1 sm:pl-[76px] xl:grid-cols-[minmax(0,1fr)_230px]">
                      <div>
                        {d.lead && <p className="mb-2 text-[17px] font-medium leading-normal text-ink">{d.lead}</p>}
                        <p className="text-[16px] leading-[1.7] text-body">{story}</p>
                        {(d.tip || d.extra) && (
                          <div className="mt-4 space-y-2.5">
                            {d.extra && (
                              <Note Icon={CirclePlus} label="Optional extra">
                                {d.extra}
                                {/* the experience page for this extra (src/content/experiences.ts) */}
                                {d.extraLink && <> · <Link href={d.extraLink.href} className="text-ink underline decoration-gold-light underline-offset-4 transition-colors hover:decoration-ink">About {d.extraLink.label.toLowerCase()}</Link></>}
                              </Note>
                            )}
                            {d.tip && <Note Icon={Lightbulb} label="Good to know">{d.tip}</Note>}
                          </div>
                        )}
                      </div>
                      <dl className="space-y-4 self-start border-t border-line pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-1">
                        {d.transfer && <Fact {...wayOf(d.transfer)}>{d.transfer}</Fact>}
                        {d.meals.length > 0 && <Fact Icon={Utensils} label="Meals">{mealList(d.meals)}</Fact>}
                        {hasNight && (
                          <Fact Icon={BedDouble} label={options.length > 1 ? "Stay at one of" : "Stay"}>
                            {options.length > 0
                              ? <span className="block space-y-2.5">{options.map((o) => <StayCard key={o.name} stay={o} photo={!before.some((b) => b.name === o.name)} />)}</span>
                              : `We choose your ${TIER_LABEL[tier].toLowerCase()} camp with you, once we know your dates.`}
                          </Fact>
                        )}
                      </dl>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}
