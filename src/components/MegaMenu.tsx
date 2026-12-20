"use client";
// Desktop dropdowns under "Safaris" and "Destinations". Content comes from navData (src/content/nav.ts).
// A simple list of one-word links and a "View all" link. The box opens like a curtain (clip-path) and the
// links fade in one after another; the timing lives in globals.css (.menu-box / .menu-link). The panel
// wrapper in Header.tsx carries data-open, and data-instant when switching menus (no replay).
import Link from "next/link";
import type { CSSProperties } from "react";
import type { NavLink } from "@/content/nav";

// items: links with an optional one-word `short` label; all: an optional "View all" link under the list
type Props = { items: (NavLink & { short?: string })[]; all?: { label: string; href: string } };

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function MenuDropdown({ items, all }: Props) {
  const link = "menu-link block whitespace-nowrap px-6 py-2.5 outline-none transition-colors duration-200 hover:bg-tint hover:text-gold focus-visible:bg-tint focus-visible:text-gold";
  return (
    // pb-4: 8px more than the top, so the curtain's slight settle never cuts off the last link
    <div className="menu-box min-w-[200px] border border-t-0 border-line bg-white pt-2 pb-4 text-left font-normal leading-normal motion-reduce:transition-none">
      <ul>
        {items.map((t, i) => (
          <li key={t.href}>
            <Link href={t.href} style={order(i)} className={`${link} text-[16px] text-ink`}>{t.short ?? t.label}</Link>
          </li>
        ))}
      </ul>
      {all && <Link href={all.href} style={order(items.length)} className={`${link} mt-1 border-t border-line pt-3 text-[14px] font-medium text-gold-dark`}>{all.label}</Link>}
    </div>
  );
}
