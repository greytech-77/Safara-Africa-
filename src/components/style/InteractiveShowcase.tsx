"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

export type ShowcaseItem = {
  id: string;
  button: ReactNode; // what the option button shows
  label?: string; // accessible name when the button content is not plain text
  panel: ReactNode; // the large panel
  detail?: ReactNode; // optional second panel (layout "split": shown under the list)
};

/*
  A list of options (tabs, pills, a route, lodge names…) that switches one large panel.
  - real <button>s with aria-pressed; arrow keys (and Home/End) move between them, one tab stop for the group
  - all panels sit in the same grid cell, so the area is as tall as the tallest panel: no layout jump
  - 250ms crossfade (instant with prefers-reduced-motion); hidden panels are inert
  Layouts: "list-top" (options, then panel), "list-bottom" (panel, then options),
           "split" (panel left; options and detail right).
  Styling comes in as class strings; buttons use aria-pressed: variants for the active look.
  autoplay (ms): moves to the next option on its own, only while the showcase is on screen. It waits while the
  pointer or keyboard focus is inside, never runs with prefers-reduced-motion, and has a pause/play button.
*/
export default function InteractiveShowcase({
  label,
  items,
  layout = "list-top",
  className = "",
  listClassName = "",
  buttonClassName = "",
  panelClassName = "",
  header,
  counter = false,
  arrows = false,
  arrowClassName = "",
  counterClassName = "",
  initial = 0,
  autoplay,
  autoplayLabel = "slideshow",
  autoplayClassName = "",
  smooth = false,
  pauseButton = true,
}: {
  label: string;
  items: ShowcaseItem[];
  layout?: "list-top" | "list-bottom" | "split";
  className?: string;
  listClassName?: string;
  buttonClassName?: string;
  panelClassName?: string;
  header?: ReactNode;
  counter?: boolean;
  arrows?: boolean;
  arrowClassName?: string;
  counterClassName?: string;
  initial?: number;
  autoplay?: number;
  autoplayLabel?: string;
  autoplayClassName?: string;
  smooth?: boolean; // slower 700ms crossfade with a slight upward drift
  pauseButton?: boolean; // false hides the pause/play button (autoplay still waits on hover and focus)
}) {
  const [sel, setSel] = useState(initial);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const n = items.length;
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false); // the pause button
  const [hold, setHold] = useState(false); // pointer or keyboard focus inside (a mouse click does not hold it)
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!autoplay) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => { mq.removeEventListener("change", onChange); io.disconnect(); };
  }, [autoplay]);

  // one timer per selection, so a click also restarts the countdown
  const running = !!autoplay && n > 1 && !paused && !hold && visible && !reduced;
  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setSel((s) => (s + 1) % n), autoplay);
    return () => clearTimeout(t);
  }, [running, sel, autoplay, n]);
  const go = (i: number, focus = false) => {
    const k = (i + n) % n;
    setSel(k);
    if (focus) btns.current[k]?.focus();
  };

  const onKey = (e: React.KeyboardEvent) => {
    // left and right swap in right-to-left layouts (Arabic), so "next" always follows the reading direction
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step = { ArrowRight: rtl ? -1 : 1, ArrowDown: 1, ArrowLeft: rtl ? 1 : -1, ArrowUp: -1 }[e.key];
    let k: number | undefined = step !== undefined ? sel + step : undefined;
    if (e.key === "Home") k = 0;
    if (e.key === "End") k = n - 1;
    if (k === undefined) return;
    e.preventDefault();
    go(k, true);
  };

  const list = (
    <div role="group" aria-label={label} onKeyDown={onKey} className={listClassName}>
      {items.map((it, i) => (
        <button
          key={it.id}
          ref={(el) => { btns.current[i] = el; }}
          type="button"
          aria-pressed={i === sel}
          aria-label={it.label}
          tabIndex={i === sel ? 0 : -1}
          onClick={() => go(i)}
          className={buttonClassName}
        >
          {it.button}
        </button>
      ))}
    </div>
  );

  const stack = (key: "panel" | "detail", cls: string) => (
    <div className={`grid ${cls}`}>
      {items.map((it, i) => (
        <div
          key={it.id}
          aria-hidden={i !== sel}
          inert={i !== sel}
          className={`[grid-area:1/1] motion-reduce:transition-none ${smooth ? "transition-[opacity,transform] duration-700 ease-in-out motion-reduce:transform-none" : "transition-opacity duration-[250ms] ease-out"} ${i === sel ? "opacity-100" : `pointer-events-none opacity-0 ${smooth ? "translate-y-3" : ""}`}`}
        >
          {it[key]}
        </div>
      ))}
    </div>
  );

  const controls = (counter || arrows) && (
    <div className="flex items-center gap-4">
      {counter && <p className={counterClassName} aria-live="polite">{sel + 1} / {n}</p>}
      {arrows && (
        <div className="flex gap-2.5">
          <button type="button" onClick={() => go(sel - 1)} aria-label="Previous" className={arrowClassName}><ChevronLeft size={20} strokeWidth={1.5} aria-hidden /></button>
          <button type="button" onClick={() => go(sel + 1)} aria-label="Next" className={arrowClassName}><ChevronRight size={20} strokeWidth={1.5} aria-hidden /></button>
        </div>
      )}
    </div>
  );

  const top = (header || controls) && <div className="mb-8 flex flex-wrap items-end justify-between gap-6 lg:mb-10">{header}{controls}</div>;

  const toggle = autoplay && pauseButton && !reduced && n > 1 && (
    <button type="button" onClick={() => setPaused((x) => !x)} aria-label={`${paused ? "Play" : "Pause"} ${autoplayLabel}`} className={autoplayClassName}>
      {paused ? <Play aria-hidden size={15} strokeWidth={1.8} /> : <Pause aria-hidden size={15} strokeWidth={1.8} />}
      <span>{paused ? "Play" : "Pause"}</span>
    </button>
  );

  if (layout === "split")
    return (
      <div ref={root} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setHold(true); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }} className={className}>
        {top}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          {stack("panel", panelClassName)}
          <div className="flex flex-col">
            {list}
            {stack("detail", "mt-8")}
          </div>
        </div>
      </div>
    );

  return (
    <div ref={root} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setHold(true); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHold(false); }} className={className}>
      {top}
      {layout === "list-top" && list}
      {stack("panel", panelClassName)}
      {layout === "list-bottom" && list}
      {toggle}
    </div>
  );
}
