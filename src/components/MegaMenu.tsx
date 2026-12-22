"use client";
// Desktop dropdowns under "Safaris" and "Destinations". Content comes from navData (src/content/nav.ts).
// A simple list of one-word links and a "View all" link. The box opens like a curtain (clip-path) and the
// links fade in one after another; the timing lives in globals.css (.menu-box / .menu-link). The panel
// wrapper in Header.tsx carries data-open, and data-instant when switching menus (no replay).
import Link from "next/link";
import type { CSSProperties } from "react";
import type { NavLink } from "@/content/nav";
import type { SafariMenu } from "@/content/safari-menu";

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

// The Safaris dropdown: "All safaris and prices" on top, then the three groups (By trip, By comfort, Travelling as)
// side by side, each under a small heading. Same box, curtain and link fade as MenuDropdown.
export function SafariDropdown({ menu }: { menu: SafariMenu }) {
  const link = "menu-link block whitespace-nowrap px-6 py-2 outline-none transition-colors duration-200 hover:bg-tint hover:text-gold focus-visible:bg-tint focus-visible:text-gold";
  let i = 0;
  return (
    <div className="menu-box border border-t-0 border-line bg-white pt-2 pb-4 text-left font-normal leading-normal motion-reduce:transition-none">
      <Link href={menu.all.href} style={order(i++)} className={`${link} border-b border-line pb-3 pt-2.5 text-[15px] font-medium text-gold-dark`}>{menu.all.label}</Link>
      <div className="flex pt-2">
        {menu.groups.map((g) => (
          <div key={g.title} className="min-w-[190px] border-l border-line first:border-l-0">
            <p style={order(i++)} className="menu-link px-6 pb-1 pt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-stone">{g.title}</p>
            <ul>
              {g.links.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} style={order(i++)} className={`${link} text-[16px] text-ink`}>{t.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
