"use client";
import { useState } from "react";
import Image from "next/image";
import { Images } from "lucide-react";
import Lightbox, { type LightboxPhoto } from "./Lightbox";

export type GalleryRow = LightboxPhoto & { title?: string; line?: string };

// Photo width (% of the row) and height per row, repeating
const W = ["md:w-[56%]", "md:w-[46%]", "md:w-[58%]", "md:w-[48%]", "md:w-[54%]", "md:w-[50%]"];
const H = ["md:h-[440px]", "md:h-[400px]", "md:h-[460px]", "md:h-[420px]", "md:h-[450px]", "md:h-[410px]"];

const viewAll = (n: number, open: () => void, className = "") => (
  <button type="button" onClick={open} className={`inline-flex min-h-[48px] items-center gap-2 rounded-[4px] border border-line-strong px-5 text-[15px] text-ink transition-colors hover:border-ink ${className}`}>
    <Images aria-hidden size={18} strokeWidth={1.5} /> View all {n} photos
  </button>
);

// Zigzag gallery: photos alternate sides and interlock (rows after the first are pulled up on wide screens;
// on phones photo and caption simply stack). With fewer than 3 captioned photos it falls back to a plain row.
export default function LodgeGallery({ rows, all, name }: { rows: GalleryRow[]; all: LightboxPhoto[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const show = (i = 0) => setOpen(i);
  const zigzag = rows.length >= 3 && rows.every((r) => r.title);

  return (
    <>
      {zigzag ? (
        <ol className="flex flex-col gap-10 md:gap-0">
          {rows.slice(0, 6).map((r, i) => {
            const right = i % 2 === 1;
            const last = i === Math.min(rows.length, 6) - 1;
            return (
              <li
                key={r.image + i}
                className={`relative flex flex-col gap-5 md:items-center md:gap-12 ${right ? "md:flex-row-reverse" : "md:flex-row"} ${i ? "md:mt-[calc(-1*clamp(0px,12vw-60px,120px))]" : ""}`}
                style={{ zIndex: i + 1 }}
              >
                <button type="button" onClick={() => show(all.findIndex((p) => p.image === r.image))} aria-label={`Open photo: ${r.alt}`} className={`group relative block h-[280px] w-full shrink-0 overflow-hidden rounded-[4px] sm:h-[360px] ${W[i % 6]} ${H[i % 6]}`}>
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width:768px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                </button>
                <div className={`md:flex-1 ${right ? "md:text-right" : ""}`}>
                  <p className="font-serif text-[26px] italic leading-none text-gold">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 font-serif text-[30px] font-medium leading-tight text-ink">{r.title}</h3>
                  {r.line && <p className="mt-2 text-[16px] font-light leading-[1.7] text-stone">{r.line}</p>}
                  {last && all.length > 1 && viewAll(all.length, () => show(0), "mt-6")}
                </div>
              </li>
            );
          })}
        </ol>
      ) : (
        <div>
          <ul className={`grid gap-4 ${rows.length >= 3 ? "sm:grid-cols-3" : rows.length === 2 ? "sm:grid-cols-2" : ""}`}>
            {rows.slice(0, 3).map((r, i) => (
              <li key={r.image + i}>
                <button type="button" onClick={() => show(all.findIndex((p) => p.image === r.image))} aria-label={`Open photo: ${r.alt}`} className="group relative block h-[260px] w-full overflow-hidden rounded-[4px] md:h-[340px]">
                  <Image src={r.image} alt={r.alt} fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none" />
                </button>
              </li>
            ))}
          </ul>
          {all.length > 1 && <div className="mt-8 text-center">{viewAll(all.length, () => show(0))}</div>}
        </div>
      )}
      {open !== null && <Lightbox photos={all} start={Math.max(0, open)} title={name} onClose={() => setOpen(null)} />}
    </>
  );
}
