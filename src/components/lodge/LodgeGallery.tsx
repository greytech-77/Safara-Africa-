"use client";
import { useState } from "react";
import Image from "next/image";
import Lightbox, { type LightboxPhoto } from "./Lightbox";

// "A glimpse of": six photos in a 3:2 grid (3 / 2 / 1 columns, so two rows on desktop), nothing written on them.
// A photo opens the full-screen viewer, which pages through all of them.
export default function LodgeGallery({ name, photos }: { name: string; photos: LightboxPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="photos" aria-labelledby="photos-title" className="px-[6%] pb-24">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="photos-title" className="text-center font-serif text-[34px] font-medium leading-[1.15] text-ink md:text-[40px]">
          A glimpse of <em className="italic text-gold-dark">{name}</em>
        </h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p, i) => (
            <li key={i}>
              <button type="button" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}: ${p.alt}`} className="relative block aspect-[3/2] w-full overflow-hidden bg-tint transition-opacity duration-[250ms] hover:opacity-90">
                <Image src={p.image} alt={p.alt} fill sizes="(min-width:1024px) 387px, (min-width:640px) 44vw, 88vw" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open !== null && <Lightbox photos={photos} start={open} title={name} onClose={() => setOpen(null)} />}
    </section>
  );
}
