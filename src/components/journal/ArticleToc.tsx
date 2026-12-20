"use client";
import { useEffect, useState } from "react";
import { track } from "@/lib/track";

// "On this page": built from the article’s H2s, the section on screen gets a gold bar. Share buttons underneath.
export default function ArticleToc({ items, title, slug }: { items: { id: string; text: string }[]; title: string; slug: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        const last = [...items].reverse().find((i) => visible.has(i.id));
        if (last) setActive(last.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  const share = () => {
    track("share", { method: "whatsapp", page: slug });
    window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${window.location.href}`)}`, "_blank", "noopener");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      track("share", { method: "copy", page: slug });
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked */ }
  };
  const btn = "grid size-11 place-items-center border border-[#CFCBC4] bg-white text-ink transition-colors hover:border-ink";

  return (
    <nav aria-label="On this page" className="flex flex-col gap-3 text-[13px]">
      <p className="text-[13px] tracking-[0.12em] text-[#6b665e]">ON THIS PAGE</p>
      <ol className="flex flex-col gap-3">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={active === i.id ? "location" : undefined}
              className={`block border-l-2 pl-3 leading-snug transition-colors ${active === i.id ? "border-[#8A6532] text-ink" : "border-transparent text-[#4a4f57] hover:text-ink"}`}
            >
              {i.text}
            </a>
          </li>
        ))}
      </ol>
      <div className="mt-2 flex items-center gap-2.5 border-t border-[#E7E4DF] pt-4">
        <button type="button" onClick={share} aria-label="Share on WhatsApp" className={btn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12Z" /></svg>
        </button>
        <button type="button" onClick={copy} aria-label="Copy link" className={btn}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1" /></svg>
        </button>
        <span role="status" className="text-[13px] text-[#2f7a4f]">{copied ? "Link copied" : ""}</span>
      </div>
    </nav>
  );
}
