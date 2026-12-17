"use client";
// Desktop dropdowns under "Safaris" and "Destinations". Content comes from navData (src/content/nav.ts).
// A simple list of one-word links and a "View all" link, revealed top to bottom when its trigger opens
// (the panel wrapper in Header.tsx carries data-open; reduced motion shows it at once).
import Link from "next/link";
import type { NavLink } from "@/content/nav";

// items: links with an optional one-word `short` label; all: an optional "View all" link under the list
type Props = { items: (NavLink & { short?: string })[]; all?: { label: string; href: string } };

export function MenuDropdown({ items, all }: Props) {
  const link = "block whitespace-nowrap px-6 py-2.5 outline-none transition-colors duration-200 hover:bg-tint hover:text-gold focus-visible:bg-tint focus-visible:text-gold";
  return (
    <div className="min-w-[200px] border border-t-0 border-line bg-white py-2 text-left font-normal leading-normal [clip-path:inset(0_0_100%_0)] transition-[clip-path] duration-300 ease-out group-data-[open=true]/panel:[clip-path:inset(0_0_0_0)] motion-reduce:transition-none">
      <ul>
        {items.map((t) => (
          <li key={t.href}>
            <Link href={t.href} className={`${link} text-[16px] text-ink`}>{t.short ?? t.label}</Link>
          </li>
        ))}
      </ul>
      {all && <Link href={all.href} className={`${link} mt-1 border-t border-line pt-3 text-[14px] font-medium text-gold-dark`}>{all.label}</Link>}
    </div>
  );
}
