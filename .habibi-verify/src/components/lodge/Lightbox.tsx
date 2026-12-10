"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxPhoto = { image: string; alt: string };

// Full-screen photo viewer. Only rendered while open, so the full-size photos load only then.
// aria-modal dialog; arrows move between photos, Escape closes; focus stays inside and returns to the opener.
export default function Lightbox({ photos, start = 0, title, onClose }: { photos: LightboxPhoto[]; start?: number; title: string; onClose: () => void }) {
  const [i, setI] = useState(start);
  const box = useRef<HTMLDivElement>(null);
  const n = photos.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    box.current?.querySelector<HTMLElement>("button")?.focus();
    return () => { document.body.style.overflow = prev; opener?.focus(); };
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); onClose(); }
    else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    else if (e.key === "Tab") {
      // keep focus inside the dialog
      const f = [...(box.current?.querySelectorAll<HTMLElement>("button") ?? [])];
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  const p = photos[i];
  return (
    <div ref={box} role="dialog" aria-modal="true" aria-label={`${title} photos`} onKeyDown={onKey} className="fixed inset-0 z-[100] flex flex-col bg-[#14110e]/97 text-linen">
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-[14px] tracking-[0.08em]" aria-live="polite">{i + 1} / {n}</p>
        <button type="button" onClick={onClose} aria-label="Close photos" className="grid size-11 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white/10">
          <X aria-hidden size={20} strokeWidth={1.6} />
        </button>
      </div>
      <div className="relative flex-1">
        <Image key={p.image} src={p.image} alt={p.alt} fill sizes="100vw" className="object-contain px-4 md:px-24" />
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 transition-colors hover:bg-black/70 md:left-6">
              <ChevronLeft aria-hidden size={24} strokeWidth={1.5} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-black/40 transition-colors hover:bg-black/70 md:right-6">
              <ChevronRight aria-hidden size={24} strokeWidth={1.5} />
            </button>
          </>
        )}
      </div>
      <p className="px-5 py-4 text-center text-[15px] text-linen/85 md:px-8">{p.alt}</p>
    </div>
  );
}
