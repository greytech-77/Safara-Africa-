"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usd } from "@/content/itinerary-core";
import { useItinerary, useQuote } from "./ItineraryState";
import { sendLead } from "@/components/journal/LeadForm";
import WhatsAppLink from "@/components/journal/WhatsAppLink";
import { track } from "@/lib/track";

const input = "w-full border border-[#cfc6b8] bg-white px-3 py-3 text-[14px] text-ink outline-none focus:border-ink";

function Stepper({ label, value, min, max, onChange, noun }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; noun: string }) {
  return (
    <div className="flex flex-1 flex-col gap-1.5">
      <span className="text-[12px] font-semibold" id={`lbl-${noun}`}>{label}</span>
      <div className="flex items-center border border-[#cfc6b8]" role="group" aria-labelledby={`lbl-${noun}`}>
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${noun}`} className="size-11 text-[18px] disabled:opacity-30">−</button>
        <span className="flex-1 text-center text-[15px] font-semibold" aria-live="polite">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${noun}`} className="size-11 text-[18px] disabled:opacity-30">+</button>
      </div>
    </div>
  );
}

// Price line shared by the sidebar and the mobile bar.
export function PriceLine({ big = true }: { big?: boolean }) {
  const { pp, placeholder } = useQuote();
  const v = placeholder ? "[PRICE]" : pp !== null ? usd(pp) : "";
  const priced = pp !== null || placeholder;
  return (
    <span className="text-[13px] text-[#4a4f57]">
      {priced ? "From " : ""}
      <strong className={`font-semibold text-ink ${big ? "text-[28px]" : "text-[20px]"}`}>{priced ? v : "Price on request"}</strong>
      {priced ? " per person" : ""}
    </span>
  );
}

export function BookingSidebar({ title }: { title: string }) {
  const { it, tier, adults, kids, setAdults, setKids } = useItinerary();
  const { pp, total, group, childOnRequest, summary, placeholder } = useQuote();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const first = useRef(true);

  // record price changes (not the first render)
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    track("price_calc", { slug: it.slug, tier, adults, children: kids, perPerson: pp ?? undefined });
  }, [it.slug, tier, adults, kids, pp]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await sendLead({
        source: "itinerary-enquiry", pageSlug: it.slug, tier, adults, children: kids,
        startDate: f.get("startDate"), name: f.get("name"), email: f.get("email"), phone: f.get("phone"), company: f.get("company"),
      });
      track("generate_lead", { source: "itinerary-enquiry", slug: it.slug, tier });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  return (
    <aside id="book" aria-labelledby="book-title" className="flex w-full scroll-mt-40 flex-col gap-3.5 self-start border border-[#e6dfd3] bg-white p-7 lg:sticky lg:top-[125px] lg:max-h-[calc(100dvh-145px)] lg:w-[380px] lg:flex-[0_0_380px] lg:overflow-y-auto lg:[scrollbar-color:#cfc6b8_transparent] lg:[scrollbar-width:thin]">
      <p id="book-title" className="text-[11px] tracking-[0.2em] text-[#8A6532]">TAILOR-MADE · PRIVATE</p>
      <PriceLine />
      <span className="text-[12px] text-[#6b665e]">
        {summary} · price updates live
        {!placeholder && total !== null && group > 1 && <><br />Estimated total: <strong className="text-ink">{usd(total)}</strong>{childOnRequest ? " + child price on request" : ""}</>}
        {!placeholder && pp === null && <><br />Price for {group} {group === 1 ? "guest" : "guests"} on request.</>}
      </span>

      {state === "done" ? (
        <div role="status" className="border-t-[3px] border-[#2f7a4f] bg-[#f3f8f4] p-4 text-[14px] leading-6 text-ink">
          <strong>Thank you.</strong> A guide will reply within 24 hours with your tailor-made proposal for {title}.
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label htmlFor="bk-date" className="text-[12px] font-semibold">Start date</label>
          <input id="bk-date" name="startDate" type="date" className={input} />
          <div className="flex gap-3">
            <Stepper label="Adults" noun="adults" value={adults} min={1} max={12} onChange={setAdults} />
            <Stepper label="Children" noun="children" value={kids} min={0} max={8} onChange={setKids} />
          </div>
          <label htmlFor="bk-name" className="text-[12px] font-semibold">Name</label>
          <input id="bk-name" name="name" autoComplete="name" className={input} />
          <label htmlFor="bk-email" className="text-[12px] font-semibold">Email</label>
          <input id="bk-email" name="email" type="email" required autoComplete="email" className={input} />
          <label htmlFor="bk-phone" className="text-[12px] font-semibold">Phone / WhatsApp</label>
          <input id="bk-phone" name="phone" type="tel" autoComplete="tel" className={input} />
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          {state === "error" && <p role="alert" className="text-[13px] text-[#a3341f]">{error}</p>}
          <button disabled={state === "sending"} className="min-h-[52px] rounded-[6px] bg-[#5C3F26] px-4 py-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#6E4D2F] disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Request this trip"}
          </button>
        </form>
      )}
      <WhatsAppLink pageTitle={title} page={it.slug} className="flex min-h-[48px] items-center justify-center border border-line-strong px-4 py-3 text-center text-[14px] text-ink transition-colors hover:border-ink">
        Chat with a guide on WhatsApp
      </WhatsAppLink>
      <p className="text-[12px] leading-[1.7] text-[#4a4f57]">No payment now · Reply within 24 h · Free changes to dates and camps<br />Licensed operator [LICENCE NO.] · TATO member</p>
    </aside>
  );
}

// Fixed bottom bar on phones: price + "Request".
export function MobileBookingBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div inert={!show} className={`fixed inset-x-0 bottom-0 z-[900] flex items-center justify-between gap-3 border-t border-[#e6dfd3] bg-white px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <PriceLine big={false} />
      <a href="#book" className="flex min-h-[44px] items-center rounded-[6px] bg-[#5C3F26] px-5 text-[14px] font-semibold text-white">Request</a>
    </div>
  );
}

// Dark band: email -> lead -> then the PDF download unlocks.
export function PdfBand() {
  const { it, tier } = useItinerary();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const bg = it.heroImages[1] ?? it.heroImages[0];
  const pdfUrl = `/api/itinerary-pdf?slug=${encodeURIComponent(it.slug)}&tier=${tier}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await sendLead({ source: "itinerary-pdf", pageSlug: it.slug, tier, email: f.get("email"), company: f.get("company"), pdfUrl });
      track("generate_lead", { source: "itinerary-pdf", slug: it.slug, tier });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  return (
    <section id="pdf" aria-labelledby="pdf-title" className="relative isolate flex scroll-mt-40 flex-wrap items-center gap-5 overflow-hidden bg-[#5C3F26] px-8 py-14 text-white md:px-10 md:py-16">
      {bg && <Image src={bg.src} alt="" fill quality={85} sizes="(min-width:1024px) 860px, 100vw" className="-z-20 object-cover" />}
      {/* darkening so the text stays readable over any photo */}
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5C3F26]/85 via-[#5C3F26]/60 to-[#5C3F26]/35" />
      <div className="flex-[1_1_300px]">
        <h2 id="pdf-title" className="font-serif text-[30px] font-medium leading-tight">Take this itinerary with you</h2>
        <p className="mt-1 text-[14px] text-[#e8ebef]">A designed PDF with the route, camps and prices, sent to your inbox.</p>
      </div>
      {state === "done" ? (
        <div role="status" className="flex flex-[1_1_320px] flex-col gap-3">
          <p className="text-[14px] text-[#e8ebef]">Thank you. We have emailed you the link too.</p>
          <a href={pdfUrl} target="_blank" rel="noopener" className="inline-flex min-h-[48px] w-fit items-center gap-2 bg-[#FAF7F2] px-5 py-3.5 text-[14px] font-semibold text-ink transition-colors hover:bg-[#F1EADF]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>
            Download the PDF
          </a>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-[1_1_320px] flex-wrap gap-2">
          <label htmlFor="pdf-email" className="sr-only">Email</label>
          <input id="pdf-email" name="email" type="email" required placeholder="Email address" autoComplete="email" className="min-h-[50px] flex-[1_1_180px] border-0 bg-white px-3.5 text-[14px] text-ink outline-none focus-visible:outline-2 focus-visible:outline-[#c99a5b]" />
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <button disabled={state === "sending"} className="min-h-[50px] bg-[#FAF7F2] px-5 text-[14px] font-semibold text-ink transition-colors hover:bg-[#F1EADF] disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Email me the PDF"}
          </button>
          {state === "error" && <p role="alert" className="basis-full text-[13px] text-[#f0b8a8]">{error}</p>}
        </form>
      )}
    </section>
  );
}
