"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Car, Footprints, Plane } from "lucide-react";

export type RouteStop = {
  place: string;
  nights: number;
  by?: "road" | "air" | "foot"; // how you get here from the stop before; not set on the first stop
  hours?: number;
};

const ICON = { road: Car, air: Plane, foot: Footprints };
const LEG_MS = 1000, PAUSE_MS = 220;
const REPEAT_MS = 7000; // after the car reaches the last stop, the route stays complete this long, then plays again
const TOP = 76, DROP = 58; // the trail swings between these heights on wide screens
const nightsText = (n: number) => `${n} ${n === 1 ? "night" : "nights"}`;
const BY = { road: "By road", air: "Flight", foot: "On foot, then by road" };
const legText = (s: RouteStop) => `${BY[s.by ?? "road"]}${s.hours ? `, about ${s.hours} h` : ""}`;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);

// The route as a trail that draws itself when it comes into view, with a car (or plane, on flights) travelling along it.
// `p` is the progress in stops: 0 = at the first stop, 1.5 = halfway from the second to the third.
// It starts complete, so the route is all there without JavaScript and for visitors who prefer less motion.
// Once finished it waits 7 seconds and plays again, on a loop; while it is off screen it waits, and the next
// round starts when it comes back into view.
export default function RouteJourney({ stops }: { stops: RouteStop[] }) {
  const last = stops.length - 1;
  const [p, setP] = useState(last);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const visible = useRef(false);
  const due = useRef(false); // a round is waiting for the route to come back into view

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current);
    clearTimeout(timer.current);
    due.current = false;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = (now - start) / (LEG_MS + PAUSE_MS);
      const leg = Math.floor(t);
      if (leg >= last) {
        setP(last);
        // play again after a pause, but only on screen
        timer.current = setTimeout(() => (visible.current ? play() : (due.current = true)), REPEAT_MS);
        return;
      }
      setP(leg + ease(Math.min(1, ((t - leg) * (LEG_MS + PAUSE_MS)) / LEG_MS)));
      frame.current = requestAnimationFrame(tick);
    };
    setP(0);
    frame.current = requestAnimationFrame(tick);
  }, [last]);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setP(0);
    due.current = true; // the first round waits for the route to come into view
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting && due.current) play();
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(frame.current); clearTimeout(timer.current); };
  }, [play]);

  const nights = stops.reduce((n, s) => n + s.nights, 0);
  const leg = (i: number) => Math.min(1, Math.max(0, p - i)); // how much of the leg after stop i is travelled

  const dot = (i: number, className: string, style?: React.CSSProperties) => (
    <span aria-hidden style={style} className={`absolute z-10 size-4 rounded-full border-2 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.34,1.8,.64,1)] ${p >= i ? "scale-100 border-gold bg-gold shadow-[0_0_0_4px_#fff,0_0_0_5px_var(--color-gold-light)]" : "scale-75 border-line-strong bg-white"} ${className}`} />
  );
  const traveller = (i: number, turn: string, style: React.CSSProperties) => {
    const by = stops[i + 1].by ?? "road";
    const Icon = ICON[by];
    return (
      <span aria-hidden style={style} className="absolute z-20 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-espresso text-white shadow-[0_4px_12px_-2px_rgba(43,38,32,0.5)]">
        <Icon strokeWidth={1.75} className={`size-[18px] ${by === "air" ? turn : ""}`} />
      </span>
    );
  };
  const reached = (i: number) => `transition-opacity duration-500 ${p >= i ? "opacity-100" : "opacity-35"}`;

  return (
    <div ref={box} className="mt-6 rounded-[2px] border border-line bg-white p-5 sm:p-6">
      <div className="flex min-h-[32px] items-center">
        <h3 className="text-[16px] font-semibold text-ink">Your route <span className="ml-1.5 font-normal text-stone">{stops.length} stops{nights > 0 && `, ${nightsText(nights)}`}</span></h3>
      </div>

      {/* wide screens: a winding trail, names above the high stops and below the low ones */}
      <ol className="hidden xl:flex" style={{ height: TOP * 2 + DROP }}>
        {stops.map((s, i) => {
          const high = i % 2 === (stops[1]?.by === "foot" ? 0 : 1); // a trek starts up on its mountain
          const y = TOP + (high ? 0 : DROP);
          const t = leg(i), x = 1.5 * t * (1 - t) + t ** 3, sy = 3 * t * t - 2 * t ** 3; // where the curve is at t
          const a = high ? 0 : DROP, b = DROP - a;
          const d = `M0 ${a} C50 ${a} 50 ${b} 100 ${b}`;
          const next = stops[i + 1];
          const NextIcon = next && ICON[next.by ?? "road"];
          return (
            <li key={i} className="relative min-w-0 flex-1">
              {next && (
                <>
                  <svg aria-hidden viewBox={`0 0 100 ${DROP}`} preserveAspectRatio="none" className="absolute left-1/2 w-full overflow-visible" style={{ top: TOP, height: DROP }}>
                    <path d={d} fill="none" stroke="var(--color-line)" strokeWidth={2} vectorEffect="non-scaling-stroke" />
                  </svg>
                  <svg aria-hidden viewBox={`0 0 100 ${DROP}`} preserveAspectRatio="none" className="absolute left-1/2 w-full overflow-visible" style={{ top: TOP, height: DROP, clipPath: `inset(-4px ${(1 - x) * 100}% -4px 0)` }}>
                    <path d={d} fill="none" stroke="var(--color-gold)" strokeWidth={2} strokeDasharray={next.by === "air" ? "6 5" : undefined} vectorEffect="non-scaling-stroke" />
                  </svg>
                  <span className={`absolute left-full z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white px-2 py-1 text-[13px] leading-none text-stone transition-opacity duration-500 ${p >= i + 0.5 ? "opacity-100" : "opacity-0"}`} style={{ top: TOP + DROP / 2 }}>
                    <NextIcon aria-hidden strokeWidth={1.5} className={`size-4 text-gold ${next.by === "air" ? "rotate-45" : ""}`} />
                    {next.hours && <span aria-hidden>{next.hours} h</span>}
                    <span className="sr-only">{legText(next)} to {next.place}</span>
                  </span>
                  {t > 0 && t < 1 && traveller(i, "rotate-45", { left: `${50 + x * 100}%`, top: TOP + a + (b - a) * sy })}
                </>
              )}
              {dot(i, "left-1/2 -ml-2 -mt-2", { top: y })}
              <span className={`absolute inset-x-1 flex flex-col text-center leading-tight ${reached(i)}`} style={high ? { bottom: TOP + DROP + 17 } : { top: y + 17 }}>
                <span className="text-[15px] font-medium text-ink">{s.place}</span>
                {s.nights > 0 && <span className="mt-0.5 text-[14px] text-stone">{nightsText(s.nights)}</span>}
              </span>
            </li>
          );
        })}
      </ol>

      {/* smaller screens: the same journey straight down */}
      <ol className="mt-4 xl:hidden">
        {stops.map((s, i) => {
          const next = stops[i + 1];
          const NextIcon = next && ICON[next.by ?? "road"];
          const t = leg(i);
          return (
            <li key={i} className={`relative pl-11 ${next ? "pb-5" : ""}`}>
              {next && (
                <>
                  <span aria-hidden className="absolute bottom-[-11px] left-[17px] top-[11px] w-0.5 bg-line" />
                  <span aria-hidden className={`absolute bottom-[-11px] left-[17px] top-[11px] ${next.by === "air" ? "border-l-2 border-dashed border-gold" : "w-0.5 bg-gold"}`} style={{ clipPath: `inset(0 0 ${(1 - t) * 100}% 0)` }} />
                  {t > 0 && t < 1 && traveller(i, "rotate-135", { left: 18, top: `calc(11px + ${t * 100}%)` })}
                </>
              )}
              {dot(i, "left-2.5 top-[3px]")}
              <p className={`flex items-baseline justify-between gap-4 leading-[22px] ${reached(i)}`}>
                <span className="text-[16px] font-medium text-ink">{s.place}</span>
                {s.nights > 0 && <span className="shrink-0 text-[15px] text-stone">{nightsText(s.nights)}</span>}
              </p>
              {next && (
                <p className={`mt-3 flex items-center gap-2 text-[14px] text-stone transition-opacity duration-500 ${p >= i + 0.5 ? "opacity-100" : "opacity-0"}`}>
                  <NextIcon aria-hidden strokeWidth={1.5} className={`size-4 text-gold ${next.by === "air" ? "rotate-135" : ""}`} />{legText(next)}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
