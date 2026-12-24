"use client";
// Mobile/tablet (< 1024px): the full-screen menu (opened from the header’s hamburger) and the sticky contact bar.
// Menu animation lives in globals.css ("Mobile menu"): the panel slides down from the top, then the items rise in one by one.
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { X, ChevronDown } from "lucide-react";
import type { NavData, NavLink } from "@/content/nav";
import { site } from "@/content/site";
import { MENU_LINKS } from "@/content/menu-links";
import { EXPERIENCE_CARDS } from "@/content/experiences";
import { usePathname } from "next/navigation";
import { telHref, waAboutPage, waLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

const icon = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
const WhatsAppIcon = () => (
  <svg {...icon}>
    <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.7-.6.9-.6.3-1.5.4-2.9-.2a9.4 9.4 0 0 1-4.3-4.3c-.6-1.4-.5-2.3-.2-2.9z" fill="currentColor" stroke="none" />
  </svg>
);
const InstagramIcon = () => <svg {...icon}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>;

// The hamburger: three thin lines that turn into an "x" (classes in globals.css). It is also the menu’s close button.
export function MenuToggle({ open, onClick, ref }: { open: boolean; onClick: () => void; ref: RefObject<HTMLButtonElement | null> }) {
  return (
    <button ref={ref} type="button" onClick={onClick} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu"
      data-state={open ? "open" : "closed"} className="burger -mr-2.5 lg:hidden">
      <span /><span /><span />
    </button>
  );
}

// sub: the links under an item; an entry with heading: true is a small group title
type Sub = NavLink & { heading?: boolean };
type Item = { label: string; href: string; active: (p: string) => boolean; sub?: Sub[] };

export function MobileMenu({ nav, open, onClose, toggleRef }: { nav: NavData; open: boolean; onClose: () => void; toggleRef: RefObject<HTMLButtonElement | null> }) {
  const pathname = usePathname() ?? "/";
  const panel = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Order: Safaris, Experiences, Destinations, Kilimanjaro, Zanzibar, Camps & lodges, About.
  // Experiences appears once at least one experience page is live. "Plan your journey" is the button under the list.
  const place = (label: string) => MENU_LINKS.find((l) => l.label === label);
  const items: Item[] = [
    // the shared Safaris menu (src/content/safari-menu.ts)
    { label: "Safaris", href: "/tours", active: (p) => p.startsWith("/tours") || p.startsWith("/travel-styles"), sub: nav.safaris.links },
    ...(EXPERIENCE_CARDS.length ? [{
      label: "Experiences", href: "/experiences", active: (p: string) => p.startsWith("/experiences"),
      sub: [{ label: "All experiences", href: "/experiences" }, ...EXPERIENCE_CARDS.map((c) => ({ label: c.name, href: c.href }))],
    }] : []),
    {
      label: "Destinations", href: "/destinations",
      active: (p) => p.startsWith("/destinations") && !MENU_LINKS.some((l) => l.href === p),
      sub: [{ label: "All destinations", href: "/destinations" }, ...nav.places],
    },
    ...["Kilimanjaro", "Zanzibar", "Camps & lodges"].map(place).filter((l) => !!l).map((l) => ({ ...l, active: (p: string) => p === l.href || p.startsWith(l.href + "/") })),
    { label: "About", href: "/about", active: (p) => p === "/about" },
  ];

  // lock page scroll while open; put the page back where it was on close (unless we navigated away)
  useEffect(() => {
    if (!open) return;
    const y = window.scrollY, path = window.location.pathname;
    const html = document.documentElement, body = document.body;
    const prev = [html.style.overflow, body.style.overflow];
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prev[0];
      body.style.overflow = prev[1];
      if (window.location.pathname === path && window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [open]);

  // first link gets focus; Esc closes; Tab stays inside the menu (plus the x button); widening to desktop closes
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => list.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true }), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const list = [toggleRef.current, ...panel.current.querySelectorAll<HTMLElement>("a[href], button")].filter(
        (el): el is HTMLElement => !!el && !el.closest("[inert]"),
      );
      const first = list[0], last = list[list.length - 1];
      const i = list.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (i === -1 || i === list.length - 1)) { e.preventDefault(); first.focus(); }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onWide = () => mq.matches && onClose();
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onWide);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); mq.removeEventListener("change", onWide); };
  }, [open, onClose, toggleRef]);

  // accordions start closed each time the menu opens
  useEffect(() => { if (!open) setExpanded(null); }, [open]);

  let n = 0; // stagger order, top to bottom
  const step = () => ({ "--i": n++ }) as React.CSSProperties;
  const linkCls = (on: boolean) => `mm__link ${on ? "text-gold" : "text-ink"}`;

  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-state={open ? "open" : "closed"}
      inert={!open}
      // any link tap closes the menu (route changes close it too, in Header)
      onClick={(e) => (e.target as HTMLElement).closest("a") && onClose()}
      className="mm lg:hidden"
    >
      <div className="flex min-h-full flex-col items-center justify-center px-6 pb-14 pt-[104px] text-center">
        <Link href="/" aria-label={`${site.name} home`} className="mm__item block w-[220px]" style={step()}>
          <Image src="/brand/logo-wildebeest.png" alt="" width={931} height={268} sizes="220px" className="h-auto w-full" />
        </Link>

        <nav aria-label="Mobile" className="mt-10">
          <ul ref={list} className="flex flex-col items-center gap-[18px]">
            {items.map((it) => {
              const on = it.active(pathname);
              if (!it.sub)
                return (
                  <li key={it.label} className="mm__item" style={step()}>
                    <Link href={it.href} aria-current={on ? "page" : undefined} className={linkCls(on)}>{it.label}</Link>
                  </li>
                );
              const isOpen = expanded === it.label;
              const id = `mm-sub-${it.label.toLowerCase()}`;
              return (
                <li key={it.label} className="mm__item flex flex-col items-center" style={step()}>
                  <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setExpanded(isOpen ? null : it.label)} className={linkCls(on)}>
                    {it.label}
                    <ChevronDown aria-hidden size={18} strokeWidth={1.5} className={`ml-2 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div id={id} inert={!isOpen} className={`mm__acc grid ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <ul className="flex min-h-0 flex-col items-center gap-3 overflow-hidden">
                      {it.sub.map((s, i) => s.heading ? (
                        <li key={s.href} className="pt-3 text-[11px] font-medium uppercase tracking-[0.18em] text-gold-dark">{s.label}</li>
                      ) : (
                        <li key={s.href} className={i === 0 ? "pt-4" : i === it.sub!.length - 1 ? "pb-1" : ""}>
                          <Link href={s.href} aria-current={pathname === s.href ? "page" : undefined}
                            className={`text-[14px] tracking-[0.12em] transition-colors duration-[250ms] hover:text-gold focus-visible:text-gold ${pathname === s.href ? "text-gold" : "text-stone"}`}>
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <span aria-hidden className="mm__item mt-10 block h-px w-10 bg-gold" style={step()} />
        <Link href="/contact" className="mm__item mt-8 inline-flex min-h-[48px] items-center rounded-[2px] bg-espresso px-8 text-[14px] font-normal tracking-[0.02em] text-linen transition-colors duration-[250ms] hover:bg-espresso-dark" style={step()}>
          Plan your journey
        </Link>
        <div className="mm__item mt-6 flex flex-col items-center gap-4" style={step()}>
          {telHref && <a href={telHref} className="text-[15px] tracking-[1px] text-ink transition-colors duration-[250ms] hover:text-gold">{site.phone}</a>}
          <a href={`mailto:${site.email}`} className="text-[15px] text-ink transition-colors duration-[250ms] hover:text-gold">{site.email}</a>
          <div className="flex items-center gap-2">
            {waLink() && <a href={waLink()!} target="_blank" rel="noopener noreferrer" aria-label="Chat with Safara Africa on WhatsApp" onClick={() => track("whatsapp_click", { page: pathname, placement: "mobile-menu" })}
              className="grid size-11 place-items-center text-ink transition-colors duration-[250ms] hover:text-gold"><WhatsAppIcon /></a>}
            {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Safara Africa on Instagram"
              className="grid size-11 place-items-center text-ink transition-colors duration-[250ms] hover:text-gold"><InstagramIcon /></a>}
          </div>
        </div>
      </div>
    </div>
  );
}

// Tablets (768-1023px) only; phones get PhoneTabBar. Thin contact bar fixed to the bottom once the visitor scrolls past the hero.
// On journal articles it becomes "Enquire" (jumps to the enquiry box) + "WhatsApp" (pre-filled with the article title).
export function StickyContactBar() {
  const pathname = usePathname();
  const article = /^\/journal\/(?!topic\/)[^/]+$/.test(pathname ?? "");
  // itinerary pages have their own price + "Request" bar, and the booking page is the form itself
  const itinerary = /^\/tours\/[^/]+$/.test(pathname ?? "") || pathname === "/contact";
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(true);
  const [articleTitle, setArticleTitle] = useState("");

  useEffect(() => {
    if (article) setArticleTitle(document.querySelector("h1")?.textContent ?? "");
  }, [article, pathname]);

  useEffect(() => {
    try { setDismissed(sessionStorage.getItem("contact-bar-dismissed") === "1"); } catch { setDismissed(false); }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setShow(window.scrollY > window.innerHeight * 0.8));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try { sessionStorage.setItem("contact-bar-dismissed", "1"); } catch {}
  };
  const visible = show && !dismissed;

  if (itinerary) return null;

  if (article) {
    // the title is read when tapped, so server and browser render the same link
    const title = articleTitle;
    return (
      <div
        inert={!show}
        className={`fixed inset-x-0 bottom-0 z-[900] flex gap-2.5 border-t border-[#E7E4DF] bg-linen px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] transition-transform duration-300 max-md:hidden lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}
      >
        <a href="#enquire" className="flex min-h-[44px] flex-1 items-center justify-center rounded-[2px] bg-[#5C3F26] text-[14px] font-semibold text-linen">Enquire</a>
        {waAboutPage("") && <a
          href={waAboutPage(title || "the Safara Journal")!}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp_click", { page: pathname ?? "", placement: "mobile-bar" })}
          className="flex min-h-[44px] flex-1 items-center justify-center border border-line-strong text-[14px] font-semibold text-ink"
        >
          WhatsApp
        </a>}
      </div>
    );
  }

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-[900] flex items-center gap-3 border-t border-line bg-linen px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] transition-transform duration-300 max-md:hidden lg:hidden ${visible ? "translate-y-0" : "translate-y-full"}`}
    >
      {telHref && <a href={telHref} className="min-w-0 flex-1 truncate text-[15px] font-medium text-ink">{site.phone}</a>}
      <Link href="/contact" className={`flex min-h-[44px] items-center justify-center rounded-[2px] bg-espresso px-4 text-[15px] text-linen ${telHref ? "shrink-0" : "flex-1"}`}>Plan your journey</Link>
      <button onClick={dismiss} aria-label="Dismiss" className="shrink-0 p-1 text-stone hover:text-ink"><X size={20} /></button>
    </div>
  );
}
