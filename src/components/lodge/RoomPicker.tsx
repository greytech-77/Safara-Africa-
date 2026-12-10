"use client";
import { useRef, useState } from "react";
import Image from "next/image";

export type Room = { name: string; count?: string; image: string; description: string; features: string[] };

// Room tiles (real buttons with aria-pressed; arrow keys move between them) and a detail panel below.
// With one room type only the panel is shown, with its photo.
export default function RoomPicker({ rooms }: { rooms: Room[] }) {
  const [sel, setSel] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const n = rooms.length;
  const r = rooms[sel];

  const onKey = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    let k = step !== undefined ? (sel + step + n) % n : undefined;
    if (e.key === "Home") k = 0;
    if (e.key === "End") k = n - 1;
    if (k === undefined) return;
    e.preventDefault();
    setSel(k);
    btns.current[k]?.focus();
  };

  const panel = (
    <div className={`grid gap-8 rounded-[4px] bg-linen p-6 md:p-10 ${n === 1 ? "md:grid-cols-2 md:items-center" : "md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16"}`} aria-live="polite">
      {n === 1 && (
        <div className="relative h-[260px] overflow-hidden rounded-[4px] md:h-[360px]"><Image src={r.image} alt={r.name} fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" /></div>
      )}
      <div>
        <h3 className="font-serif text-[32px] font-medium leading-tight text-ink">{r.name}</h3>
        {r.count && <p className="mt-1 text-[14px] uppercase tracking-[0.14em] text-gold-dark">{r.count}</p>}
        <p className="mt-4 text-[17px] font-light leading-[1.8] text-body">{r.description}</p>
      </div>
      {r.features.length > 0 && (
        <div className={n === 1 ? "md:col-span-2" : ""}>
          <p className="text-[13px] uppercase tracking-[0.16em] text-stone">In the room</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {r.features.map((f) => <li key={f} className="py-3 text-[16px] text-ink">{f}</li>)}
          </ul>
        </div>
      )}
    </div>
  );

  if (n === 1) return panel;

  return (
    <div>
      <div role="group" aria-label="Room types" onKeyDown={onKey} className={`grid gap-4 ${n === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {rooms.map((x, i) => (
          <button
            key={x.name}
            ref={(el) => { btns.current[i] = el; }}
            type="button"
            aria-pressed={i === sel}
            tabIndex={i === sel ? 0 : -1}
            onClick={() => setSel(i)}
            className="group relative h-[300px] overflow-hidden rounded-[4px] text-left text-white outline-offset-4 aria-pressed:outline aria-pressed:outline-[3px] aria-pressed:outline-ink focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-gold"
          >
            <Image src={x.image} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
            <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.65),rgba(0,0,0,0)_60%)]" />
            <span className="absolute inset-x-0 bottom-0 p-6">
              <span className="block font-serif text-[30px] leading-tight">{x.name}</span>
              {x.count && <span className="mt-1 block text-[14px] text-white/90">{x.count}</span>}
            </span>
          </button>
        ))}
      </div>
      <div className="mt-8">{panel}</div>
    </div>
  );
}
