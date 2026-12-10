"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Search, ChevronDown } from "lucide-react";
import type { NavData } from "@/content/nav";
import { site } from "@/content/site";
import SearchOverlay from "./SearchOverlay";
import { MenuToggle, MobileMenu, StickyContactBar } from "./MobileMenu";
import { TilesPanel } from "./MegaMenu";
import { MENU_LINKS } from "@/content/menu-links";
import { alternatePath, basePath, localePath, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";
import { track } from "@/lib/track";

type Key = "dest" | "styles";
const tel = `tel:${site.phone.replace(/\s/g, "")}`;
const FIXED_AT = 150; // px of scroll before the header turns solid

/*
  States
  A  transparent: top of page, no menu open -> gradient, white text, outlined button
  B  is-fixed:    scrolled past 150px        -> white, shadow, dark text, solid ochre button
  C  is-active:   a dropdown is open         -> looks like B, plus a dim backdrop over the page
*/
export default function Header({ nav, locale = "en" }: { nav: NavData; locale?: Locale }) {
  const pathname = usePathname();
  const t = UI[locale];
  const habibiHref = localePath(locale, "/habibi-in-serengeti");
  // the same page in the other language (only on translated pages); the #package hash is kept on click
  const other = locale === "en" ? "ar" : "en";
  const switchHref = alternatePath(pathname ?? "/", other);
  const [fixed, setFixed] = useState(false);
  const [open, setOpen] = useState<Key | null>(null);
  const [seen, setSeen] = useState<Set<Key>>(new Set()); // panels mount on first open, so their images load lazily
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const intent = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedAt = useRef(0);
  const triggers = useRef<Partial<Record<Key, HTMLButtonElement | null>>>({});
  const searchBtn = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  const show = useCallback((k: Key | null) => {
    if (intent.current) clearTimeout(intent.current);
    setOpen((cur) => {
      if (k && k !== cur) openedAt.current = Date.now();
      return k;
    });
    if (k) setSeen((s) => (s.has(k) ? s : new Set(s).add(k)));
  }, []);

  // hover intent: wait 150ms before opening; swap instantly once a panel is already open
  const hover = (k: Key | null) => {
    if (intent.current) clearTimeout(intent.current);
    if (k && open) return show(k);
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

  // pages without a photo hero start with the white header
  const p = basePath(pathname ?? "/"); // the same rules for /ar pages
  // travel-style pages: private luxury uses the dark header; family keeps rounded buttons
  const tone: "light" | "dark" | "family" =
    p === "/travel-styles/private-luxury" ? "dark" : p === "/travel-styles/family-safaris" ? "family" : "light";
  const alwaysSolid = p === "/contact" || p === "/lodges" || p.startsWith("/tours/") || (p.startsWith("/journal/") && !p.startsWith("/journal/topic/")); // booking, itinerary and article pages
  const solid = alwaysSolid || fixed || open !== null;
  const dark = tone === "dark";
  const solidBg = dark ? "bg-[#17130F] shadow-[0_1px_0_rgba(201,164,106,0.2)]" : "bg-linen shadow-[0_1px_0_rgba(138,101,50,0.35),0_4px_4px_rgba(43,38,32,0.06)]"; // thin gold line ties in the gold logo
  const ctaSolid = dark
    ? "border-[#C9A46A] bg-transparent text-[#C9A46A] uppercase tracking-[0.12em] text-[12px]! hover:bg-[#C9A46A] hover:text-[#17130F]"
    : "border-espresso bg-espresso text-linen hover:border-gold hover:bg-gold";
  const goldAccent = solid && !dark && !drawer ? "text-gold-dark" : ""; // search icon and phone match the gold logo on the light header
  // while the mobile menu is open the header goes clear: only the x (the hamburger) shows, above the menu panel
  const fg = drawer ? "text-ink" : !solid ? "text-white" : dark ? "text-[#F3EDE4]" : "text-text";
  const behindMenu = `transition-opacity duration-[250ms] ${drawer ? "invisible opacity-0" : ""}`;
  const closeMenu = useCallback(() => { setDrawer(false); burger.current?.focus(); }, []);
  // only after scrolling (short pages show the footer straight away), never with a menu open; keyboard focus brings it back
  const hidden = atFooter && fixed && !drawer && open === null && !search;

  const item = (k: Key, label: string, panel: ReactNode) => (
    <li className="flex h-full items-center" onMouseEnter={() => hover(k)}>
      <button
        ref={(el) => { triggers.current[k] = el; }}
        aria-expanded={open === k}
        aria-controls={`menu-${k}`}
        onFocus={() => show(k)}
        onClick={() => (open === k && Date.now() - openedAt.current > 400 ? show(null) : show(k))}
        className={`flex items-center gap-1 whitespace-nowrap px-2 xl:max-[1440px]:px-3 min-[1440px]:px-[18px] transition-colors duration-[250ms] ease-in-out hover:text-gold ${open === k ? "text-gold" : ""}`}
      >
        {label}
        <ChevronDown size={15} aria-hidden className={`transition-transform duration-[250ms] ${open === k ? "rotate-180" : ""}`} />
      </button>
      <div
        id={`menu-${k}`}
        onKeyDown={panelKeys}
        className={`absolute inset-x-0 top-full bg-linen text-ink transition-[opacity,visibility] duration-[250ms] ease-in-out ${open === k ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        {seen.has(k) && panel}
      </div>
    </li>
  );

  return (
    <>
      {/* backdrop that dims the page while a dropdown is open (sits just under the header) */}
      <div aria-hidden className={`pointer-events-none fixed inset-0 z-[999] h-screen transition-[background-color] duration-[250ms] ease-in-out ${open ? "bg-black/50" : "bg-transparent"}`} />
      <header
        ref={headerRef}
        onMouseLeave={() => hover(null)}
        onClick={(e) => (e.target as HTMLElement).closest("a") && show(null)}
        className={`site-header fixed inset-x-0 top-0 z-[1000] pb-3 pt-5 transition-[background-color,box-shadow,transform] duration-[250ms] ease-in-out ${
          drawer ? "bg-transparent" : solid ? solidBg : "bg-[linear-gradient(rgba(0,0,0,0.4)_0%,rgba(0,0,0,0)_87%)]"
        } ${hidden ? "-translate-y-full shadow-none focus-within:translate-y-0" : ""} ${open ? "is-active" : ""} ${fixed ? "is-fixed" : ""}`}
      >
        <div className={`flex h-[69px] items-center gap-6 px-5 sm:px-8 lg:gap-4 xl:gap-6 xl:px-12 ${fg} transition-colors duration-[250ms] ease-in-out`}>
          {/* logo */}
          <Link href={localePath(locale, "/")} aria-label={t.homeAria} className={`shrink-0 ${behindMenu}`}>
            {/* Both logo files are drawn at the same width (the scrolled size), stacked in one grid cell,
                so the logo never changes size between states. The two PNGs have different proportions. */}
            <span className={`grid w-[160px] items-center transition-[filter] duration-[250ms] lg:w-[140px] xl:w-[200px] ${solid ? "" : "drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"}`}>
              <Image src="/brand/logo-white.png" alt="" width={871} height={278} priority sizes="200px" className={`h-auto w-full [grid-area:1/1] transition-opacity duration-[250ms] ${solid && !dark ? "opacity-0" : ""}`} />
              <Image src="/brand/logo-espresso.png" alt="" width={902} height={266} priority sizes="200px" className={`h-auto w-full [grid-area:1/1] transition-opacity duration-[250ms] ${solid && !dark ? "" : "opacity-0"}`} />
            </span>
          </Link>

          {/* primary nav */}
          <nav aria-label={t.primaryNav} className="hidden h-full flex-1 justify-center lg:flex">
            <ul className={`flex h-full items-center text-[14px] font-medium normal-case leading-[26px] tracking-normal xl:max-[1536px]:text-[16px] min-[1536px]:text-[18px] ${solid ? "" : "[text-shadow:0_1px_3px_rgba(0,0,0,0.55)]"}`}>
              <li className="flex h-full items-center" onMouseEnter={() => hover(null)}>
                <Link href={habibiHref} aria-current={p === "/habibi-in-serengeti" ? "page" : undefined} className={`whitespace-nowrap px-2 xl:max-[1440px]:px-3 min-[1440px]:px-[18px] no-underline transition-colors duration-[250ms] ease-in-out hover:text-gold ${solid && !dark ? "aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[10px]" : ""}`}>{t.habibi}</Link>
              </li>
              {item("dest", t.destinations, <TilesPanel tiles={nav.countries} />)}
              {item("styles", t.safaris, <TilesPanel tiles={nav.styles} />)}
              {MENU_LINKS.map((l) => (
                <li key={l.href} className="flex h-full items-center" onMouseEnter={() => hover(null)}>
                  <Link href={l.href} aria-current={p === l.href || p.startsWith(l.href + "/") ? "page" : undefined} className={`whitespace-nowrap px-2 xl:max-[1440px]:px-3 min-[1440px]:px-[18px] no-underline transition-colors duration-[250ms] ease-in-out hover:text-gold ${solid && !dark ? "aria-[current=page]:underline aria-[current=page]:decoration-gold aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[10px]" : ""}`}>{t.menu[l.href] ?? l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ms-auto flex items-center gap-5 lg:ms-0">
            {/* language switch: only on pages that exist in both languages */}
            {switchHref && (
              <a
                href={switchHref}
                hrefLang={t.switchTo.lang}
                lang={t.switchTo.lang}
                aria-label={t.switchTo.aria}
                onClick={(e) => {
                  e.preventDefault();
                  track("language_switch", { from: locale, to: other, page: p });
                  window.location.href = switchHref + window.location.hash;
                }}
                className={`whitespace-nowrap text-[15px] font-medium transition-colors duration-[250ms] hover:text-gold ${other === "ar" ? "font-[family-name:var(--font-amiri)] text-[17px]" : ""} ${goldAccent} ${behindMenu}`}
              >
                {t.switchTo.label}
              </a>
            )}
            {/* search */}
            <button ref={searchBtn} onClick={() => setSearch(true)} aria-label={t.search} className={`p-1 transition-colors duration-[250ms] ease-in-out hover:text-gold ${goldAccent} ${behindMenu}`}>
              <Search size={21} />
            </button>
            {/* contact button + phone, stacked (from tablet up; on small phones it lives in the menu) */}
            <div className={`hidden flex-col items-center gap-1 sm:flex ${behindMenu}`}>
              <Link
                href="/contact"
                className={`flex h-9 items-center whitespace-nowrap ${tone === "family" ? "rounded-[40px]" : "rounded-[2px]"} border px-3 text-[14px] font-normal xl:px-[18px] xl:text-[15px] transition-colors duration-[250ms] ease-in-out ${
                  solid ? ctaSolid : "border-linen bg-linen text-ink hover:border-sand hover:bg-sand"
                }`}
              >
                {t.plan}
              </Link>
              <a href={tel} dir="ltr" className={`mt-1 whitespace-nowrap text-[14px] font-medium leading-[14px] transition-colors duration-[250ms] hover:text-gold ${goldAccent}`}>{site.phone}</a>
            </div>
            <MenuToggle ref={burger} locale={locale} open={drawer} onClick={() => (drawer ? closeMenu() : setDrawer(true))} />
          </div>
        </div>
      </header>

      <MobileMenu nav={nav} locale={locale} open={drawer} onClose={closeMenu} toggleRef={burger} />
      <SearchOverlay items={nav.search} open={search} onClose={() => { setSearch(false); searchBtn.current?.focus(); }} />
      <StickyContactBar locale={locale} />
    </>
  );
}
