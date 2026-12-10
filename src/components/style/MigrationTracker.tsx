"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Zone = "north" | "west" | "central" | "east" | "south";
export type MigrationMonth = { month: string; season: string; where: string; text: string; zone: Zone; href: string };

const ZONES: { id: Zone; name: string; area: string }[] = [
  { id: "north", name: "North", area: "Mara River" },
  { id: "east", name: "East", area: "Lobo" },
  { id: "west", name: "West", area: "Grumeti" },
  { id: "central", name: "Central", area: "Seronera" },
  { id: "south", name: "South", area: "Ndutu plains" },
];

// "Follow the herds": 12 month buttons, a simplified map of the Serengeti in 5 zones (the selected month's zone
// lights up) and the month's text. Opens on the current month. Arrow keys move between months.
export default function MigrationTracker({ months }: { months: MigrationMonth[] }) {
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { setSel(new Date().getMonth()); }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let n: number | undefined = step !== undefined ? (sel + step + 12) % 12 : undefined;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = 11;
    if (n === undefined) return;
    e.preventDefault();
    setSel(n);
    btns.current[n]?.focus();
  };

  const m = months[sel];
  const zone = ZONES.find((z) => z.id === m.zone)!;

  return (
    <div>
      <div role="group" aria-label="Month" onKeyDown={onKey} className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
        {months.map((x, i) => (
          <button
            key={x.month}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-pressed={i === sel}
            aria-label={x.month}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            className={`min-h-[48px] text-[15px] font-medium uppercase tracking-[0.06em] transition-colors duration-200 focus-visible:outline-[#E7B48A] ${i === sel ? "bg-[#E7B48A] text-[#2B2620]" : "bg-white/[0.06] text-[#F3E9DB] hover:bg-white/[0.12]"}`}
          >
            {x.month.slice(0, 3)}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
        {/* simplified map: five zones of the Serengeti ecosystem, north at the top */}
        <div
          role="img"
          aria-label={`Map of the Serengeti in five areas. In ${m.month} the herds are usually in the ${zone.name.toLowerCase()}: ${zone.area}.`}
          className="grid h-[320px] gap-1.5 [grid-template-areas:'north_north_east''west_central_east''south_south_south'] [grid-template-columns:1fr_1.2fr_0.9fr] [grid-template-rows:1fr_1.1fr_1fr] md:h-[400px]"
        >
          {ZONES.map((z) => {
            const on = z.id === m.zone;
            return (
              <div key={z.id} style={{ gridArea: z.id }} className={`flex flex-col justify-end p-4 transition-colors duration-300 motion-reduce:transition-none ${on ? "bg-[#E7B48A] text-[#2B2620]" : "border border-[#F3E9DB]/20 text-[#F3E9DB]/75"}`}>
                <span className="text-[12px] uppercase tracking-[0.18em]">{z.name}</span>
                <span className="font-serif text-[20px] font-semibold leading-tight md:text-[24px]">{z.area}</span>
              </div>
            );
          })}
        </div>

        <div key={sel} className="fade-in" aria-live="polite">
          <p className="text-[13px] uppercase tracking-[0.16em] text-[#E7B48A]">{m.month} · {m.season}</p>
          <p className="mt-3 font-serif text-[34px] font-semibold leading-[1.1] text-[#F3E9DB] md:text-[42px]">{m.where}</p>
          <p className="mt-4 max-w-[480px] text-[17px] font-light leading-[1.8] text-[#F3E9DB]/90">{m.text}</p>
          <Link href={m.href} className="mt-6 inline-block text-[15px] text-[#E7B48A] underline decoration-1 underline-offset-4 hover:decoration-2">Journeys for {m.month}</Link>
        </div>
      </div>
    </div>
  );
}
