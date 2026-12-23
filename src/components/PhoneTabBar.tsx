"use client";
// Phones (< 768px): the bottom bar with five items, and the small Contact panel it opens.
// Not shown on single tour pages, which keep their own price + "Request" bar (itinerary/Booking.tsx).
// Hidden while the keyboard, the full menu or search is open. body:has(.tabbar) in globals.css keeps the
// page and the footer clear of it.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

// The bar icons: one set drawn for Safara, 24px grid, the same thin stroke and round ends throughout.
type IconProps = { className?: string };
const Svg = ({ children, className }: IconProps & { children: React.ReactNode }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>{children}</svg>
);
const Binoculars = (p: IconProps) => (
  <Svg {...p}>
    <circle cx="6.5" cy="16" r="3.5" /><circle cx="17.5" cy="16" r="3.5" />
    <path d="M3.4 14.4 5.3 7.6C5.5 6.7 6.3 6 7.2 6H9a1 1 0 0 1 1 1v8.2M20.6 14.4l-1.9-6.8C18.5 6.7 17.7 6 16.8 6H15a1 1 0 0 0-1 1v8.2M10 11.5h4M7 6V4.5h2.5V6M17 6V4.5h-2.5V6" />
  </Svg>
);
// Kilimanjaro: Kibo’s broad flat top with its snow line, and the smaller jagged Mawenzi peak beside it
const Kilimanjaro = (p: IconProps) => (
  <Svg {...p}>
    <path d="M2 19.5h20M2.5 19.5 8 11.2c.4-.6 1-.9 1.7-.9h4.4c.7 0 1.3.3 1.7.9l1.3 2 1.5-1.8 3.4 8.1" />
    <path d="m6.9 13 1.6 1 1.4-1.2 1.2 1 1.2-1 1.4 1.2 1.6-1" />
  </Svg>
);
// Zanzibar: a dhow, its slanted lateen sail filled with wind, the bow rising at the front
const Dhow = (p: IconProps) => (
  <Svg {...p}>
    <path d="M3 15.5h15.2c.9 0 1.8-.4 2.4-1l.9-.9-1.5 4.1a2 2 0 0 1-1.9 1.3H6.1a2 2 0 0 1-1.8-1.1zM12.5 15.5V8.3" />
    <path d="M3.5 4 20.5 12.2c-3.8.4-7.3 1.3-10.5 2.6C8.4 11 6.3 7.4 3.5 4z" />
  </Svg>
);
const Bubble = (p: IconProps) => (
  <Svg {...p}>
    <path d="M20 11.5c0 3.9-3.6 7-8 7-1.2 0-2.3-.2-3.3-.6L4 19.5l1.4-3.7C4.5 14.6 4 13.1 4 11.5c0-3.9 3.6-7 8-7s8 3.1 8 7z" />
    <circle cx="8.5" cy="11.5" r=".7" fill="currentColor" stroke="none" /><circle cx="12" cy="11.5" r=".7" fill="currentColor" stroke="none" /><circle cx="15.5" cy="11.5" r=".7" fill="currentColor" stroke="none" />
  </Svg>
);
const MenuLines = (p: IconProps) => (
  <Svg {...p}><path d="M4.5 9h15M9.5 15h10" /></Svg>
);

const WA_MESSAGE = "Hello Safara Africa, I would like help planning a safari.";

export default function PhoneTabBar({ onMenu, covered }: { onMenu: () => void; covered: boolean }) {
  const p = usePathname() ?? "/";
  const [contact, setContact] = useState(false);
  const [typing, setTyping] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const contactBtn = useRef<HTMLButtonElement>(null);

  // keyboard open = a text field has focus (phones raise the keyboard for these)
  useEffect(() => {
    const field = (t: EventTarget | null) =>
      t instanceof HTMLElement && (t.matches("textarea, select, [contenteditable=''], [contenteditable='true']") ||
        (t.matches("input") && !["checkbox", "radio", "button", "submit", "reset", "range", "color", "file"].includes((t as HTMLInputElement).type)));
    const onIn = (e: FocusEvent) => setTyping(field(e.target));
    const onOut = () => setTyping(false);
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => { document.removeEventListener("focusin", onIn); document.removeEventListener("focusout", onOut); };
  }, []);

  // the panel closes on navigation, and when the menu or search opens
  useEffect(() => setContact(false), [p]);
  useEffect(() => { if (covered) setContact(false); }, [covered]);

  const close = useCallback(() => { setContact(false); contactBtn.current?.focus({ preventScroll: true }); }, []);

  // Escape closes; focus moves into the panel and back to the Contact button
  useEffect(() => {
    if (!contact) return;
    const t = setTimeout(() => closeBtn.current?.focus({ preventScroll: true }), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [contact, close]);

  if (/^\/tours\/[^/]+$/.test(p)) return null;

  const hidden = covered || typing;
  const wa = waLink(WA_MESSAGE);
  const items = [
    { label: "Safaris", href: "/tours", Icon: Binoculars, on: p === "/tours" || p.startsWith("/travel-styles") },
    { label: "Kilimanjaro", href: "/destinations/kilimanjaro", Icon: Kilimanjaro, on: p === "/destinations/kilimanjaro" },
    { label: "Zanzibar", href: "/destinations/zanzibar", Icon: Dhow, on: p === "/destinations/zanzibar" },
  ];
  const cell = "flex min-h-[56px] min-w-[44px] flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap text-[11px] leading-none tracking-[0.02em] transition-colors duration-200";

  return (
    <>
      <nav
        aria-label="Quick links"
        inert={hidden}
        className={`tabbar fixed inset-x-0 bottom-0 z-[950] border-t border-line bg-white pb-[env(safe-area-inset-bottom)] transition-transform duration-200 md:hidden ${hidden ? "translate-y-full" : ""}`}
      >
        <ul className="flex px-[max(4px,env(safe-area-inset-left))]">
          {items.map(({ label, href, Icon, on }) => (
            <li key={href} className="flex flex-1">
              <Link href={href} aria-current={on ? "page" : undefined} className={`${cell} ${on ? "font-medium text-espresso" : "text-stone hover:text-ink"}`}>
                <Icon />{label}
              </Link>
            </li>
          ))}
          <li className="flex flex-1">
            <button ref={contactBtn} type="button" onClick={() => setContact(true)} aria-haspopup="dialog" aria-expanded={contact} aria-controls="contact-panel"
              className={`${cell} font-medium text-espresso`}>
              <Bubble />Contact
            </button>
          </li>
          <li className="flex flex-1">
            <button type="button" onClick={onMenu} aria-controls="mobile-menu" className={`${cell} text-stone hover:text-ink`}>
              <MenuLines />Menu
            </button>
          </li>
        </ul>
      </nav>

      {/* Contact panel: tap outside, the x or Escape closes it */}
      <div className={`fixed inset-0 z-[1050] md:hidden ${contact ? "" : "pointer-events-none"}`} inert={!contact}>
        <div onClick={close} aria-hidden className={`absolute inset-0 bg-ink/40 transition-opacity duration-200 ${contact ? "opacity-100" : "opacity-0"}`} />
        <div id="contact-panel" role="dialog" aria-modal="true" aria-labelledby="contact-panel-title"
          className={`absolute inset-x-0 bottom-0 rounded-t-2xl bg-white px-5 pb-[calc(24px+env(safe-area-inset-bottom))] pt-5 shadow-[0_-8px_24px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out motion-reduce:transition-none ${contact ? "translate-y-0" : "translate-y-full"}`}>
          <div className="flex items-center justify-between">
            <h2 id="contact-panel-title" className="font-serif text-[24px] leading-tight text-ink">Talk to us</h2>
            <button ref={closeBtn} type="button" onClick={close} aria-label="Close" className="-mr-2 grid size-11 place-items-center text-stone hover:text-ink">
              <X size={22} strokeWidth={1.5} aria-hidden />
            </button>
          </div>
          <div className="mt-4 flex flex-col gap-3">
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { page: p, placement: "phone-contact-panel" })}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-[2px] border border-espresso text-[15px] font-medium text-espresso">
                <Bubble className="size-5" />Chat on WhatsApp
              </a>
            )}
            <Link href="/contact" onClick={() => setContact(false)}
              className="flex min-h-[52px] items-center justify-center rounded-[2px] bg-espresso text-[15px] font-medium text-linen">
              Plan your journey
            </Link>
          </div>
          <p className="mt-4 text-center text-[13px] text-stone">
            or email <a href={`mailto:${site.email}`} className="text-ink underline decoration-line-strong underline-offset-4">{site.email}</a>
          </p>
        </div>
      </div>
    </>
  );
}
