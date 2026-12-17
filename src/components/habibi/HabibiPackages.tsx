"use client";
import Image from "next/image";
import { Route } from "@/components/Arrow";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link2, Minus, Plus } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { CURRENCIES, CURRENCY_LABEL, DEFAULT_CURRENCY, HABIBI, daysLabel, formatPrice, type Currency, type HabibiPackage } from "@/content/habibi";
import { waLink } from "@/lib/whatsapp";
import { track } from "@/lib/track";

export type PackageView = Omit<HabibiPackage, "basedOnTourSlug" | "usdFrom" | "order"> & { usd: number | null };

const STORE = "habibi-currency";
export const BOOK_EVENT = "habibi:book"; // the enquiry form listens for this
const t = HABIBI.packages;

/*
  The Habibi packages: a currency switch and an accordion (one package open at a time; the first by default).
  - /habibi-in-serengeti#honeymoon opens that package and scrolls to it; opening one updates the hash (replaceState, no jump)
  - currency: USD by default in English, SAR in Arabic; the choice is remembered (localStorage)
  - "Book this package" pre-fills the enquiry form at the bottom of the page with the package and currency
*/
export default function HabibiPackages({ items, locale, heading }: { items: PackageView[]; locale: Locale; heading?: ReactNode }) {
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY[locale]);
  const [copied, setCopied] = useState<string | null>(null);
  const rows = useRef<Record<string, HTMLLIElement | null>>({});

  // remembered currency
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE) as Currency | null;
      if (saved && CURRENCIES.includes(saved)) setCurrency(saved);
    } catch {}
  }, []);

  // a package named in the hash opens and comes into view (on load and when the hash changes)
  const fromHash = useCallback(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!items.some((p) => p.id === id)) return;
    setOpen(id);
    requestAnimationFrame(() => rows.current[id]?.scrollIntoView({ block: "start" }));
  }, [items]);
  useEffect(() => {
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [fromHash]);

  const toggle = (id: string) => {
    const next = open === id ? null : id;
    setOpen(next);
    if (next) {
      history.replaceState(null, "", `#${next}`);
      track("package_open", { package: next, language: locale });
    }
  };

  const chooseCurrency = (c: Currency) => {
    setCurrency(c);
    try { localStorage.setItem(STORE, c); } catch {}
    window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: { currency: c } }));
    track("currency_change", { currency: c, language: locale });
  };

  const book = (p: PackageView) => {
    window.dispatchEvent(new CustomEvent(BOOK_EVENT, { detail: { package: p.id, currency } }));
    track("book_package", { package: p.id, currency, language: locale });
  };

  const share = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 2500);
    } catch {
      window.location.hash = id;
    }
  };

  return (
    <div>
      {/* heading row: the heading at the start, the currency switch at the end */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      {heading}
      <div role="group" aria-label={t.currency[locale]} className="flex flex-wrap items-center gap-2">
        <span aria-hidden className="me-1 text-[14px] text-stone">{t.currency[locale]}</span>
        {CURRENCIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={currency === c}
            onClick={() => chooseCurrency(c)}
            className="min-h-[44px] min-w-[52px] rounded-[2px] border border-line-strong px-3 text-[14px] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-linen"
          >
            {CURRENCY_LABEL[c][locale]}
          </button>
        ))}
      </div>
      </div>

      <ul className="mt-8 flex flex-col gap-3">
        {items.map((p) => {
          const isOpen = open === p.id;
          const price = p.usd ? formatPrice(p.usd, currency, locale) : null;
          const btnId = `pkg-btn-${p.id}`;
          const panelId = `pkg-panel-${p.id}`;
          return (
            <li key={p.id} id={p.id} ref={(el) => { rows.current[p.id] = el; }} className="scroll-mt-[20px] border border-line bg-white">
              <h3>
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(p.id)}
                  className="grid w-full grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 p-4 text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:grid-cols-[72px_minmax(0,1fr)_auto_auto] sm:gap-6 sm:p-5"
                >
                  <span className="relative block h-[56px] w-[72px] overflow-hidden rounded-[2px]">
                    <Image src={p.image} alt="" fill sizes="72px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13px] text-gold-dark">{p.tag[locale]}</span>
                    <span className="mt-0.5 block font-serif text-[24px] font-medium leading-[1.2] text-ink sm:text-[30px]">{p.title[locale]}</span>
                    <span className="mt-1 block text-[14px] text-stone sm:hidden">
                      {daysLabel(p.days, locale)} · {price ? <span dir="ltr">{price}</span> : t.onRequest[locale]}
                    </span>
                  </span>
                  <span className="hidden text-end sm:block">
                    <span className="block text-[14px] text-stone">{daysLabel(p.days, locale)}</span>
                    {price ? (
                      <>
                        <span className="block text-[12px] text-stone">{t.from[locale]}</span>
                        <span dir="ltr" className="block font-serif text-[24px] font-medium text-ink">{price}</span>
                      </>
                    ) : (
                      <span className="block text-[15px] text-ink">{t.onRequest[locale]}</span>
                    )}
                  </span>
                  <span aria-hidden className="grid size-10 place-items-center rounded-full border border-line-strong text-ink">
                    {isOpen ? <Minus size={18} strokeWidth={1.5} /> : <Plus size={18} strokeWidth={1.5} />}
                  </span>
                </button>
              </h3>

              {/* the panel: height transition from 0fr to 1fr (instant with reduced motion) */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="mx-4 grid gap-8 border-t border-line py-6 sm:mx-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
                    <div>
                      <p className="text-[13px] text-gold-dark">{t.route[locale]}</p>
                      <p className="mt-1 text-[16px] text-ink"><Route text={p.route[locale]} /></p>
                      <p className="mt-6 text-[13px] text-gold-dark">{t.plan[locale]}</p>
                      <ol className="mt-2 divide-y divide-line">
                        {p.plan.map((d, i) => (
                          <li key={i} className="grid gap-1 py-3 sm:grid-cols-[110px_minmax(0,1fr)] sm:gap-4">
                            <span className="text-[14px] text-stone">{d.when[locale]}</span>
                            <span>
                              <span className="block font-serif text-[20px] font-medium leading-snug text-ink"><Route text={d.title[locale]} /></span>
                              <span className="mt-0.5 block text-[15px] leading-[1.7] text-body">{d.note[locale]}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="h-fit bg-tint p-6">
                      <p className="text-[13px] text-gold-dark">{t.faith[locale]}</p>
                      <p className="mt-1 text-[15px] leading-[1.7] text-ink">{p.faith[locale]}</p>
                      <p className="mt-5 text-[13px] text-gold-dark">{t.included[locale]}</p>
                      <ul className="mt-1 list-disc space-y-1 ps-5 text-[15px] leading-[1.6] text-ink marker:text-gold-dark">
                        {p.included[locale].map((x) => <li key={x}>{x}</li>)}
                      </ul>
                      <p className="mt-5 text-[13px] text-gold-dark">{t.best[locale]}</p>
                      <p className="mt-1 text-[15px] text-ink">{p.bestMonths[locale]}</p>
                      <div className="mt-6 flex flex-col gap-2.5">
                        <a href="#enquire" onClick={() => book(p)} className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] bg-espresso px-6 text-[15px] text-linen transition-colors hover:bg-espresso-dark">
                          {t.book[locale]}
                        </a>
                        {waLink(t.waHello + p.title.ar) && <a
                          href={waLink(t.waHello + p.title.ar)!}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => track("whatsapp_click", { package: p.id, language: locale, placement: "habibi-package" })}
                          className="inline-flex min-h-[48px] items-center justify-center rounded-[2px] border border-line-strong px-6 text-[15px] text-ink transition-colors hover:border-ink"
                        >
                          {t.ask[locale]}
                        </a>}
                        <button type="button" onClick={() => share(p.id)} className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 text-[14px] text-ink underline decoration-gold-light underline-offset-4 hover:decoration-ink">
                          <Link2 aria-hidden size={16} strokeWidth={1.5} />
                          {t.share[locale]}
                        </button>
                        <p role="status" className="min-h-[1.2em] text-center text-[13px] text-stone">{copied === p.id ? t.copied[locale] : ""}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-[14px] text-stone">{t.note[locale]}</p>
    </div>
  );
}
