"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Search, ChevronDown } from "lucide-react";
import type { NavData } from "@/content/nav";
import { site } from "@/content/site";
import SearchOverlay from "./SearchOverlay";
import PhoneTabBar from "./PhoneTabBar";
import { MenuToggle, MobileMenu, StickyContactBar } from "./MobileMenu";
import { MenuDropdown } from "./MegaMenu";
import { MENU_LINKS } from "@/content/menu-links";
import { telHref } from "@/lib/whatsapp";

type Key = "dest" | "safaris";
const FIXED_AT = 150; // px of scroll before the header may slide away at the footer

/*
  States
  A  top of page: white, dark text, solid button. Pages start under it (layout.tsx)
  B  is-fixed:    scrolled past 150px        -> same look; slides away once the footer is in view
  C  is-active:   a dropdown is open         -> same look; a small card drops under its trigger (no page dimming)
*/
export default function Header({ nav }: { nav: NavData }) {
  const pathname = usePathname();
  const [fixed, setFixed] = useState(false);
  const [open, setOpen] = useState<Key | null>(null);
  const [swap, setSwap] = useState(false); // moved straight from one open menu to the other: swap the panels at once, no curtain
  const [seen, setSeen] = useState<Set<Key>>(new Set()); // panels mount on first open, so their images load lazily
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);
  const current = useRef<Key | null>(null);
  const triggers = useRef<Partial<Record<Key, HTMLButtonElement | null>>>({});
  const searchBtn = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  const mounted = useRef<Set<Key>>(new Set());
  const mount = useCallback((k: Key) => {
    if (mounted.current.has(k)) return false;
    mounted.current.add(k);
    setSeen(new Set(mounted.current));
    return true;
  }, []);

  const show = useCallback((k: Key | null) => {
    if (intent.current) clearTimeout(intent.current);
    const reveal = () => {
      const cur = current.current;
      if (k && k !== cur) openedAt.current = Date.now();
      if (k !== cur) setSwap(Boolean(k && cur));
      current.current = k;
      setOpen(k);
    };
    // a panel mounting for the first time is painted closed for a frame, so its curtain still plays
    if (k && mount(k)) requestAnimationFrame(() => requestAnimationFrame(reveal));
    else reveal();
  }, [mount]);

  // hover intent: wait 150ms before opening; swap instantly once a panel is already open
  const hover = (k: Key | null) => {
    if (intent.current) clearTimeout(intent.current);
    if (k && open) return show(k);
    if (k) mount(k); // mount during the hover delay so the panel is ready when it opens
    intent.current = setTimeout(() => show(k), 150);
  };

  // scroll -> is-fixed, throttled to one update per frame
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setFixed(window.scrollY > FIXED_AT));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  // footer in view -> the header slides away (it returns when the footer leaves the screen)
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { rootMargin: "0px 0px -15% 0px" });
    io.observe(footer);
    return () => { io.disconnect(); setAtFooter(false); };
  }, [pathname]);

  // close everything on navigation
  useEffect(() => {
    show(null);
    setDrawer(false);
    setSearch(false);
  }, [pathname, show]);

  // Esc and click-outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      triggers.current[open]?.focus();
      show(null);
    };
    const onDown = (e: MouseEvent) => { if (!headerRef.current?.contains(e.target as Node)) show(null); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [open, show]);

  // arrow keys move between links inside an open panel
  const panelKeys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>("a[href]:not([tabindex='-1']), button")];
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (i < 0) return;
    e.preventDefault();
    const next = e.key === "ArrowDown" || e.key === "ArrowRight" ? i + 1 : i - 1;
    items[(next + items.length) % items.length]?.focus();
  };

  const p = pathname ?? "";
  const solidBg = "bg-linen shadow-[0_1px_0_rgba(138,101,50,0.35),0_4px_4px_rgba(43,38,32,0.06)]"; // thin gold line ties in the gold logo
  const ctaSolid = "border-espresso bg-espresso text-linen hover:border-gold hover:bg-gold";
  const goldAccent = !drawer ? "text-gold-dark" : ""; // search icon and phone match the gold logo on the light header
  // while the mobile menu is open the header goes clear: only the x (the hamburger) shows, above the menu panel
  const fg = drawer ? "text-ink" : "text-text";
  const behindMenu = `transition-opacity duration-[250ms] ${drawer ? "invisible opacity-0" : ""}`;
  const closeMenu = useCallback(() => { setDrawer(false); burger.current?.focus(); }, []);
  // only after scrolling (short pages show the footer straight away), never with a menu open; keyboard focus brings it back
  const hidden = atFooter && fixed && !drawer && open === null && !search;

  // The label is a link to the section’s index page; the chevron beside it is the button that opens the panel
  // (hover opens it too). Touch screens: tap the word to go, tap the chevron for the menu.
  const item = (k: Key, label: string, href: string, panel: ReactNode) => (
    <li
      className="relative flex h-full items-center"
      onMouseEnter={() => hover(k)}
      onBlur={(e) => { if (open === k && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) show(null); }}
    >
      <span className={`flex items-center whitespace-nowrap pl-2 pr-1 xl:max-[1440px]:pl-3 min-[1440px]:pl-[18px] min-[1440px]:pr-[14px] transition-colors duration-[250ms] ease-in-out ${open === k ? "text-gold" : ""}`}>
        <Link
          href={href}
          aria-current={p === href || p.startsWith(href + "/") ? "page" : undefined}
          className="no-underline transition-colors duration-[250ms] ease-in-out hover:text-gold aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[10px]"
        >
          {label}
        </Link>
        <button
          ref={(el) => { triggers.current[k] = el; }}
          type="button"
          aria-expanded={open === k}
          aria-controls={`menu-${k}`}
          aria-label={`${label} menu`}
          onClick={() => (open === k && Date.now() - openedAt.current > 400 ? show(null) : show(k))}
          onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) show(k); }}
          className="-my-2 p-1.5 transition-colors duration-[250ms] ease-in-out hover:text-gold"
        >
          <ChevronDown size={15} aria-hidden className={`transition-transform duration-[250ms] ${open === k ? "rotate-180" : ""}`} />
        </button>
      </span>
      {/* centred under the trigger; pt bridges the gap below the header so the pointer can cross it */}
      <div className="pointer-events-none absolute inset-x-0 top-full flex justify-center">
        <div
          id={`menu-${k}`}
          onKeyDown={panelKeys}
          data-open={open === k}
          data-instant={swap ? "true" : undefined}
          className={`group/panel pt-[12px] transition-[opacity,visibility] duration-300 ease-out ${open === k ? "pointer-events-auto visible opacity-100" : "invisible opacity-0"}`}
        >
          {seen.has(k) && panel}
        </div>
      </div>
    </li>
  );

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => hover(null)}
        onClick={(e) => (e.target as HTMLElement).closest("a") && show(null)}
        className={`site-header fixed inset-x-0 top-0 z-[1000] pb-3 pt-5 transition-[background-color,box-shadow,transform] duration-[250ms] ease-in-out ${
          drawer ? "bg-transparent" : solidBg
        } ${hidden ? "-translate-y-full shadow-none focus-within:translate-y-0" : ""} ${open ? "is-active" : ""} ${fixed ? "is-fixed" : ""}`}
      >
        <div className={`flex h-[69px] items-center gap-6 px-5 sm:px-8 lg:gap-4 xl:gap-6 xl:px-12 ${fg} transition-colors duration-[250ms] ease-in-out`}>
          {/* logo */}
          <Link href="/" aria-label={`${site.name} home`} className={`shrink-0 lg:mr-6 xl:mr-12 ${behindMenu}`}>
            <span className="grid w-[200px] items-center lg:w-[185px] xl:w-[265px]">
              <Image src="/brand/logo-wildebeest.png" alt="" width={1461} height={348} priority sizes="265px" className="h-auto w-full" />
            </span>
          </Link>

          {/* primary nav */}
          <nav aria-label="Primary" className="hidden h-full flex-1 justify-center lg:flex">
            <ul className={`flex h-full items-center text-[14px] font-medium normal-case leading-[26px] tracking-normal xl:max-[1536px]:text-[16px] min-[1536px]:text-[18px]`}>
              {item("safaris", "Safaris", "/tours", <MenuDropdown items={nav.safaris.links.slice(0, -1)} all={nav.safaris.links.at(-1)} />)}
              {item("dest", "Destinations", "/destinations", <MenuDropdown items={nav.places} />)}
              {MENU_LINKS.filter((l) => l.desktop !== false).map((l) => (
                <li key={l.href} className="flex h-full items-center" onMouseEnter={() => hover(null)}>
                  <Link href={l.href} aria-current={p === l.href || p.startsWith(l.href + "/") ? "page" : undefined} className={`whitespace-nowrap px-2 xl:max-[1440px]:px-3 min-[1440px]:px-[18px] no-underline transition-colors duration-[250ms] ease-in-out hover:text-gold aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[10px]`}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-5 lg:ml-0">
            {/* search */}
            <button ref={searchBtn} onClick={() => setSearch(true)} aria-label="Search" className={`p-1 transition-colors duration-[250ms] ease-in-out hover:text-gold ${goldAccent} ${behindMenu}`}>
              <Search size={21} />
            </button>
            {/* contact button + phone, stacked (from tablet up; on small phones it lives in the menu) */}
            <div className={`hidden flex-col items-center gap-1 sm:flex ${behindMenu}`}>
              <Link
                href="/contact"
                className={`flex h-9 items-center whitespace-nowrap rounded-[2px] border px-3 text-[14px] font-normal xl:px-[18px] xl:text-[15px] transition-colors duration-[250ms] ease-in-out ${
                  ctaSolid
                }`}
              >
                Plan your journey
              </Link>
              {telHref && <a href={telHref} className={`mt-1 whitespace-nowrap text-[14px] font-medium leading-[14px] transition-colors duration-[250ms] hover:text-gold ${goldAccent}`}>{site.phone}</a>}
            </div>
            <MenuToggle ref={burger} open={drawer} onClick={() => (drawer ? closeMenu() : setDrawer(true))} />
          </div>
        </div>
      </header>

      <MobileMenu nav={nav} open={drawer} onClose={closeMenu} toggleRef={burger} />
      <SearchOverlay items={nav.search} open={search} onClose={() => { setSearch(false); searchBtn.current?.focus(); }} />
      <StickyContactBar />
      <PhoneTabBar onMenu={() => setDrawer(true)} covered={drawer || search} />
    </>
  );
}
