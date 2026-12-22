"use client";
// Phones (< 768px): the bottom bar with five items, and the small Contact panel it opens.
// Not shown on single tour pages, which keep their own price + "Request" bar (itinerary/Booking.tsx).
// Hidden while the keyboard, the full menu or search is open. body:has(.tabbar) in globals.css keeps the
// page and the footer clear of it.
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Binoculars, Mountain, TreePalm, MessageCircle, Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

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
    { label: "Kilimanjaro", href: "/destinations/kilimanjaro", Icon: Mountain, on: p === "/destinations/kilimanjaro" },
    { label: "Zanzibar", href: "/destinations/zanzibar", Icon: TreePalm, on: p === "/destinations/zanzibar" },
  ];
  const cell = "flex min-h-[56px] min-w-[44px] flex-1 flex-col items-center justify-center gap-1 whitespace-nowrap text-[11px] leading-none tracking-[0.02em] transition-colors duration-200";
  const icon = { size: 22, strokeWidth: 1.5, "aria-hidden": true } as const;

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
                <Icon {...icon} />{label}
              </Link>
            </li>
          ))}
          <li className="flex flex-1">
            <button ref={contactBtn} type="button" onClick={() => setContact(true)} aria-haspopup="dialog" aria-expanded={contact} aria-controls="contact-panel"
              className={`${cell} font-medium text-espresso`}>
              <MessageCircle {...icon} />Contact
            </button>
          </li>
          <li className="flex flex-1">
            <button type="button" onClick={onMenu} aria-controls="mobile-menu" className={`${cell} text-stone hover:text-ink`}>
              <Menu {...icon} />Menu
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
                <MessageCircle size={20} strokeWidth={1.5} aria-hidden />Chat on WhatsApp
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
