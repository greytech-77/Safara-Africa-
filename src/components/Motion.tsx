"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

// Site motion. Wraps the page content (layout.tsx) and adds nothing visible: it marks the pages that animate
// (data-motion="on", read by the CSS in globals.css under "site motion") and gives each kind of element its own
// entrance as it scrolls into view:
//   card grids   rise in, staggered across each row        (.m-up)
//   photos       wipe open while the photo settles from a zoom (.m-frame, .m-frame-x for wide photos)
//   headings     rise out of a mask                         (.m-rise)
//   small labels wipe in from the left                      (.m-wipe)
//   intro text   comes into focus out of a soft blur        (.m-soft)
//   ruled lists  slide in from the left, one line at a time (.m-slide)
//   buttons      grow in                                    (.m-pop)
// Only elements below the fold at load are animated, so nothing on screen ever blinks out. When an entrance ends
// its classes come off, so hover effects and layout work exactly as before. No motion with reduced motion set.
// Team, About and the Journal keep their own, calmer pages, and so does each trip page (/tours/<trip>);
// the /tours list itself keeps the motion.
const OFF = ["/team", "/about", "/journal"];
const isOff = (p: string) => OFF.some((o) => p === o || p.startsWith(o + "/")) || p.startsWith("/tours/");

// Already animated by their own components, or not page content
const SKIP = ".reveal, .fade-in, .hero-in, .leap-in, .soft-fade, .slide-from-left, .slide-from-right, nav, form, dialog, [role='dialog'], [aria-hidden='true'], [data-motion-skip]";
const BUTTONS = ".btn, .btn-primary, .btn-secondary, .btn-light, .btn-navy, .btn-ghost, .btn-outline, .cta__btn";
const DURATION = 1700; // longest entrance (photo settle), ms

type Item = { el: HTMLElement; cls: string; delay: number };

function collect(root: HTMLElement): Item[] {
  const fold = innerHeight * 0.9;
  const items: Item[] = [];
  const taken = new Set<Element>(); // animated elements: nothing inside them animates on its own
  const inTaken = (el: Element) => {
    for (let p: Element | null = el; p && p !== root; p = p.parentElement) if (taken.has(p)) return true;
    return false;
  };
  const ok = (el: Element): el is HTMLElement =>
    el instanceof HTMLElement && !inTaken(el) && !el.closest(SKIP) && el.getClientRects().length > 0 && el.getBoundingClientRect().top > fold && !/\bopacity-/.test(el.className);
  const add = (el: HTMLElement, cls: string, delay = 0) => { items.push({ el, cls, delay }); taken.add(el); };

  // 1. Card grids: a grid (or wrapping flex row) of like children, each holding a photo or a link.
  //    Stagger runs across each row, so the second row does not wait for the first.
  for (const g of root.querySelectorAll<HTMLElement>("ul, ol, div")) {
    const kids = [...g.children] as HTMLElement[];
    if (kids.length < 2 || kids.length > 40 || inTaken(g) || g.closest(SKIP)) continue;
    const cs = getComputedStyle(g);
    if (!(cs.display.includes("grid") || (cs.display.includes("flex") && cs.flexWrap === "wrap"))) continue;
    const sigs = kids.map((k) => k.tagName + k.className);
    const top = Math.max(...sigs.map((s) => sigs.filter((x) => x === s).length));
    if (top < 2 || top < kids.length * 0.6) continue;
    if (!kids.every((k) => k.offsetHeight >= 60 && (!!k.querySelector("img, a, h3, h2") || k.matches("a")))) continue;
    const rows = new Map<number, number>();
    for (const k of kids) {
      if (!ok(k)) continue;
      const row = Math.round(k.getBoundingClientRect().top / 8);
      const col = rows.get(row) ?? 0;
      rows.set(row, col + 1);
      add(k, "m-up", Math.min(col, 5) * 90);
    }
  }

  // 2. Ruled lists (hairlines between lines): each line slides in, one after another.
  for (const l of root.querySelectorAll<HTMLElement>(".divide-y, ul:has(> li[class*='border-b']), ul:has(> li[class*='border-t'])")) {
    let i = 0;
    for (const li of l.children) if (ok(li)) add(li, "m-slide", Math.min(i++, 10) * 60);
  }

  // 3. Photos (next/image fill): the frame wipes open, upwards; wide frames wipe left to right.
  for (const im of root.querySelectorAll<HTMLImageElement>('img[data-nimg="fill"][loading="lazy"]')) {
    const f = im.parentElement;
    if (!f || taken.has(f) || !ok(f)) continue;
    const r = f.getBoundingClientRect();
    if (r.width < 160 || r.height < 120) continue;
    add(f, r.width / r.height >= 1.5 ? "m-frame m-frame-x" : "m-frame");
  }

  // 4. Small labels: uppercase, tracked-out lines above headings.
  for (const el of root.querySelectorAll<HTMLElement>(".eyebrow, p[class*='uppercase'], span[class*='uppercase']")) {
    if (/tracking|eyebrow/.test(el.className) && (el.textContent ?? "").length <= 48 && ok(el)) add(el, "m-wipe");
  }

  // 5. Headings, then up to two lines of text right after them.
  for (const h of root.querySelectorAll<HTMLElement>("h2, h1")) {
    if (!ok(h)) continue;
    const label = h.previousElementSibling && taken.has(h.previousElementSibling);
    add(h, "m-rise", label ? 120 : 0);
    let n = h.nextElementSibling, k = 0;
    while (n && k < 2 && n.tagName === "P") {
      if (ok(n)) add(n, "m-soft", 160 + k * 100);
      n = n.nextElementSibling;
      k++;
    }
  }

  // 6. Buttons, after the text around them.
  const seen = new Map<Element, number>();
  for (const b of root.querySelectorAll<HTMLElement>(BUTTONS)) {
    if (!ok(b)) continue;
    const i = seen.get(b.parentElement!) ?? 0;
    seen.set(b.parentElement!, i + 1);
    add(b, "m-pop", 200 + i * 80);
  }
  return items;
}

function animate(root: HTMLElement) {
  const items = collect(root);
  const timers: number[] = [];
  const byEl = new Map(items.map((it) => [it.el, it]));
  const clear = (it: Item) => {
    it.el.classList.remove(...it.cls.split(" "), "m-in");
    if (it.delay) it.el.style.transitionDelay = "";
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const it = byEl.get(e.target as HTMLElement);
        if (!e.isIntersecting || !it) continue;
        io.unobserve(it.el);
        it.el.classList.add("m-in");
        timers.push(window.setTimeout(() => clear(it), it.delay + DURATION));
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  for (const it of items) {
    it.el.classList.add(...it.cls.split(" "));
    if (it.delay) it.el.style.transitionDelay = `${it.delay}ms`;
    io.observe(it.el);
  }
  return () => {
    io.disconnect();
    timers.forEach(clearTimeout);
    items.forEach(clear);
  };
}

export default function Motion({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const on = !isOff(pathname);
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const root = ref.current;
    const firstLoad = first.current;
    first.current = false;
    if (!root || !on || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // moving between pages: the new page fades in (not on the first load, which must paint at once)
    if (!firstLoad) {
      root.classList.remove("m-page");
      void root.offsetWidth;
      root.classList.add("m-page");
    }
    // wait two frames, for the router to scroll the new page to the top, before measuring what is below the fold
    let stop: (() => void) | undefined;
    const f = requestAnimationFrame(() => requestAnimationFrame(() => { stop = animate(root); }));
    return () => { cancelAnimationFrame(f); stop?.(); };
  }, [pathname, on]);

  return <div ref={ref} data-motion={on ? "on" : "off"}>{children}</div>;
}
