"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type Zone = "north" | "west" | "central" | "east" | "south";
export type MigrationMonth = { month: string; season: string; where: string; text: string; zone: Zone; href: string };

const ZONES: Record<Zone, { name: string; area: string }> = {
  north: { name: "North", area: "Mara River" },
  east: { name: "East", area: "Lobo" },
  west: { name: "West", area: "Grumeti" },
  central: { name: "Centre", area: "Seronera" },
  south: { name: "South", area: "Ndutu plains" },
};

// "Follow the herds": a strip of 12 month buttons above one box that shows the selected month.
// Opens on the current month. Arrow keys move between months; the box has previous/next buttons too.
export default function MigrationTracker({ months }: { months: MigrationMonth[] }) {
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => { setSel(new Date().getMonth()); }, []);

  const go = (n: number, focus = false) => {
    const i = (n + 12) % 12;
    setSel(i);
    if (focus) btns.current[i]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let n: number | undefined = step !== undefined ? sel + step : undefined;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = 11;
    if (n === undefined) return;
    e.preventDefault();
    go(n, true);
  };

  const m = months[sel];
  const zone = ZONES[m.zone];

  return (
    <div>
      <div role="group" aria-label="Choose a month" onKeyDown={onKey} className="grid grid-cols-6 gap-1 sm:grid-cols-12">
        {months.map((x, i) => (
          <button
            key={x.month}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-pressed={i === sel}
            aria-controls="herds-panel"
            aria-label={x.month}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => go(i)}
            className={`min-h-[44px] text-[14px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline-[#FDFCFA] ${i === sel ? "bg-[#FDFCFA] text-[#2B2620]" : "bg-white/[0.06] text-[#FDFCFA]/85 hover:bg-white/[0.14] hover:text-[#FDFCFA]"}`}
          >
            {x.month.slice(0, 3)}
          </button>
        ))}
      </div>

      {/* the one box: everything about the selected month */}
      <div id="herds-panel" className="mt-3 border border-[#FDFCFA]/20 text-[#FDFCFA]">
        <div key={sel} className="fade-in flex items-center justify-between gap-4 px-4 py-3" aria-live="polite">
          <div>
            <span className="block text-[12px] uppercase tracking-[0.12em] text-[#FDFCFA]/75">{zone.name}</span>
            <span className="block font-serif text-[20px] font-semibold leading-tight">{zone.area}</span>
          </div>
          <Link href={m.href} className="shrink-0 text-[14px] text-[#FDFCFA] underline decoration-1 underline-offset-4 hover:decoration-2">Journeys for {m.month}</Link>
        </div>
      </div>
    </div>
  );
}
