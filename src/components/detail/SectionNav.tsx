"use client";
import { useEffect, useState } from "react";

export type SectionLink = { id: string; label: string };

// Sticky tab menu under a hero, linking to the sections of a long page. The section on screen is underlined.
// Once the last linked section has scrolled past, no tab is underlined and the menu slides away under the header.
export default function SectionNav({ label, links }: { label: string; links: SectionLink[] }) {
  const [active, setActive] = useState<string>();
  const [done, setDone] = useState(false);

  useEffect(() => {
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const first = [...links].reverse().find((l) => visible.has(l.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-170px 0px -55% 0px" },
    );
    for (const l of links) {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    }

    // past the end of the last linked section (its bottom has gone above the menu)?
    const last = links.length ? document.getElementById(links[links.length - 1].id) : null;
    const start = links.length ? document.getElementById(links[0].id) : null;
    let frame = 0;
    const check = () => {
      frame = 0;
      if (start && start.getBoundingClientRect().top > innerHeight * 0.45) setActive(undefined); // still above the first section
      if (last) setDone(last.getBoundingClientRect().bottom < 170);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [links]);

  const current = done ? undefined : active;

  return (
    <nav
      aria-label={label}
      className={`sticky top-[101px] z-20 border-b border-line bg-linen transition-[transform,opacity,visibility] duration-300 motion-reduce:transition-none ${done ? "invisible -translate-y-full opacity-0" : ""}`}
    >
      <ul className="container-x no-scrollbar flex gap-8 overflow-x-auto whitespace-nowrap [&>:first-child]:ml-auto [&>:last-child]:mr-auto max-xl:[mask-image:linear-gradient(90deg,#000_calc(100%-48px),transparent)]">
        {links.map((l) => (
          <li key={l.id}>
            <a
              href={`#${l.id}`}
              aria-current={current === l.id ? "true" : undefined}
              className="group relative block py-[19px] text-[15px] text-ink/80 transition-colors hover:text-ink aria-[current=true]:text-ink"
            >
              {l.label}
              <span aria-hidden className={`absolute bottom-[14px] left-0 h-px w-full origin-left bg-current transition-transform duration-300 group-hover:scale-x-100 ${current === l.id ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
