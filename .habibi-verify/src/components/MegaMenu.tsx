"use client";
// Desktop dropdown panels. Content comes from navData (src/content/nav.ts), which mirrors the existing menu.
import Link from "next/link";
import Image from "next/image";
import type { NavData } from "@/content/nav";

// Image-tile row: one tile per sub-page, full-bleed
export function TilesPanel({ tiles }: { tiles: NavData["styles"] }) {
  return (
    <ul className="grid" style={{ gridTemplateColumns: `repeat(${tiles.length}, minmax(0, 1fr))` }}>
      {tiles.map((t) => (
        <li key={t.href}>
          <Link href={t.href} className="group relative flex h-[185px] items-center justify-center overflow-hidden px-4 text-center">
            <Image src={t.image} alt="" fill sizes="20vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="absolute inset-0 bg-black/35 transition-colors duration-[250ms] group-hover:bg-black/55" />
            <span className="relative font-serif text-[30px] font-light leading-[30px] text-white">{t.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
