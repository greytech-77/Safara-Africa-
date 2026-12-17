"use client";
import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string; caption?: string };

// The trip in photos: one open, the others as slim slices. Point at, tap or tab to a slice to open it.
export default function PhotoStrip({ photos, className = "" }: { photos: Photo[]; className?: string }) {
  const [open, setOpen] = useState(0);
  if (!photos.length) return null;
  const picture = (p: Photo, i: number) => (
    <Image src={p.src} alt={p.alt} fill priority={i === 0} quality={85} sizes="(min-width:1024px) 720px, 90vw" className="object-cover" />
  );
  if (photos.length === 1) return <div className={`relative overflow-hidden rounded-[2px] bg-tint ${className}`}>{picture(photos[0], 0)}</div>;
  return (
    <div role="group" aria-label="Photos from this trip" className={`flex gap-1.5 ${className}`}>
      {photos.map((p, i) => {
        const on = i === open;
        return (
          <button key={p.src} type="button" aria-pressed={on} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(i); }}
            className={`relative min-w-0 basis-0 overflow-hidden rounded-[2px] bg-tint transition-[flex-grow] duration-500 ease-out motion-reduce:transition-none ${on ? "grow-[4] sm:grow-[6]" : "grow"}`}>
            {picture(p, i)}
            <span aria-hidden className={`absolute inset-0 bg-ink/20 transition-opacity duration-500 ${on ? "opacity-0" : ""}`} />
            {p.caption && (
              <span aria-hidden className={`absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-ink/80 to-transparent px-4 pb-3 pt-10 text-left text-[15px] text-white transition-opacity duration-300 ${on ? "opacity-100 delay-200" : "opacity-0"}`}>{p.caption}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
