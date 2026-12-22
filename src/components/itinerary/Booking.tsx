"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { usd } from "@/content/itinerary-core";
import { useItinerary, useQuote } from "./ItineraryState";
import { TierSwitch } from "./TierAndDays";
import { sendLead } from "@/components/journal/LeadForm";
import WhenField from "@/components/WhenField";
import { REPLY, site } from "@/content/site";
import WhatsAppLink from "@/components/journal/WhatsAppLink";
import { track } from "@/lib/track";

// Fields sit in bordered groups with hairlines between them, so the form reads as two short blocks.
const groupBox = "divide-y divide-[#CFCBC4] rounded-[2px] border border-[#CFCBC4]";
const cell = "relative px-3.5 pt-2 focus-within:shadow-[inset_0_0_0_2px_var(--color-gold)]";
const field = "block [&:is(select)]:-ml-1 h-9 w-full bg-transparent pb-1 text-[16px] text-ink outline-none!";
const fieldLabel = "block text-[13px] text-stone";

function Stepper({ label, value, min, max, onChange, noun }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void; noun: string }) {
  const btn = "grid size-11 place-items-center text-ink transition-colors hover:text-gold disabled:opacity-30";
  return (
    <div className="flex items-center justify-between pl-3.5 pr-1" role="group" aria-labelledby={`lbl-${noun}`}>
      <span className="text-[15px] text-ink" id={`lbl-${noun}`}>{label}</span>
      <div className="flex items-center">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`Fewer ${noun}`} className={btn}><Minus aria-hidden strokeWidth={1.5} className="size-4" /></button>
        <span className="w-6 text-center text-[16px] font-semibold" aria-live="polite">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`More ${noun}`} className={btn}><Plus aria-hidden strokeWidth={1.5} className="size-4" /></button>
      </div>
    </div>
  );
}

// Price line shared by the sidebar and the mobile bar.
export function PriceLine({ big = true }: { big?: boolean }) {
  const { pp } = useQuote();
  const priced = pp !== null;
  return (
    <span className="text-[13px] text-[#5E554A]">
      {priced ? "From " : ""}
      <strong className={`font-semibold text-ink ${!priced ? (big ? "text-[22px]" : "text-[16px]") : big ? "text-[28px]" : "text-[20px]"}`}>{priced ? usd(pp) : "Price on request"}</strong>
      {priced ? " per person" : ""}
    </span>
  );
}

export function BookingSidebar({ title }: { title: string }) {
  const { it, tiers, tier, adults, kids, setAdults, setKids } = useItinerary();
  const { pp, total, group, childOnRequest, summary } = useQuote();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [ref, setRef] = useState("");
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
      const sent = await sendLead({
        source: "itinerary-enquiry", pageSlug: it.slug, tier, adults, children: kids,
        startDate: f.get("startDate"), travelMonth: f.get("when"), name: f.get("name"), email: f.get("email"), phone: f.get("phone"), company: f.get("company"),
      });
      setRef(sent.ref ?? "");
      track("generate_lead", { source: "itinerary-enquiry", slug: it.slug, tier });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  return (
    <aside id="book" aria-labelledby="book-title" className="w-full scroll-mt-16 self-start rounded-[2px] border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-[180px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-h-[calc(100dvh-196px)] lg:overflow-y-auto lg:[scrollbar-color:#CDBFA9_transparent] lg:[scrollbar-width:thin]">
      <h2 id="book-title" className="font-serif text-[26px] font-medium leading-tight text-ink">Request this trip</h2>
      <p className="mt-1"><PriceLine /></p>

      {state === "done" ? (
        <div role="status" className="mt-4 border-t-[3px] border-[#2f7a4f] bg-[#f3f8f4] p-4 text-[15px] leading-6 text-ink">
          <strong>Thank you.</strong> We have your request for {title} and will reply {REPLY}.{ref && <> Your reference is <strong className="whitespace-nowrap">{ref}</strong>.</>}
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 flex flex-col gap-3">
          {tiers.length > 1 && <TierSwitch full />}
          {/* the trip */}
          <div className={groupBox}>
            <div className={cell}><WhenField id="bk-date" name="when" input={field} label={fieldLabel} compact /></div>
            <Stepper label="Adults" noun="adults" value={adults} min={1} max={12} onChange={setAdults} />
            <Stepper label="Children" noun="children" value={kids} min={0} max={8} onChange={setKids} />
          </div>
          {/* about you */}
          <div className={groupBox}>
            <div className={cell}>
              <label htmlFor="bk-email" className={fieldLabel}>Email</label>
              <input id="bk-email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
            <div className="flex divide-x divide-[#CFCBC4]">
              <div className={`${cell} min-w-0 flex-1`}>
                <label htmlFor="bk-name" className={fieldLabel}>Name</label>
                <input id="bk-name" name="name" autoComplete="name" className={field} />
              </div>
              <div className={`${cell} min-w-0 flex-1`}>
                <label htmlFor="bk-phone" className={fieldLabel}>Phone (optional)</label>
                <input id="bk-phone" name="phone" type="tel" autoComplete="tel" className={field} />
              </div>
            </div>
          </div>
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          <div aria-live="polite" className="my-1 text-[14px] leading-snug text-stone empty:hidden">
            {total !== null && (
              <p className="flex items-end justify-between gap-4">
                <span><span className="block font-medium text-ink">Estimated total</span>{summary}{childOnRequest && <span className="block">Child price on request</span>}</span>
                <strong className="text-[20px] font-semibold leading-none text-ink">{usd(total)}</strong>
              </p>
            )}
            {pp === null && it.rates.some((r) => r.tier === tier && Object.keys(r.perPerson).length > 0) && <p>Our listed price is for 2 guests. We will send you a price for {group}.</p>}
          </div>

          {state === "error" && <p role="alert" className="text-[14px] text-[#a3341f]">{error}</p>}
          <button disabled={state === "sending"} className="min-h-[50px] rounded-[2px] bg-espresso px-4 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-espresso-dark disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Send my request"}
          </button>
        </form>
      )}
      <WhatsAppLink pageTitle={title} page={it.slug} className="mt-3 flex min-h-[44px] items-center justify-center rounded-[2px] border border-line-strong px-4 py-2 text-center text-[14px] text-ink transition-colors hover:border-ink">
        Chat with a guide on WhatsApp
      </WhatsAppLink>
      <ul className="mt-3.5 space-y-1 text-[14px] leading-snug text-stone">
        {["Nothing to pay now", `We reply ${REPLY}`, ...(site.licenceNumber ? [`TALA licence ${site.licenceNumber}`] : [])].map((x) => (
          <li key={x} className="flex items-center gap-2"><Check aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-gold" />{x}</li>
        ))}
      </ul>
    </aside>
  );
}

// Fixed bottom bar on phones: price + "Request". Steps aside while the booking form itself is on screen.
export function MobileBookingBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const form = document.getElementById("book")?.getBoundingClientRect();
      setShow(window.scrollY > 600 && !(form && form.top < window.innerHeight - 120 && form.bottom > 0));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div inert={!show} className={`fixed inset-x-0 bottom-0 z-[900] flex items-center justify-between gap-3 border-t border-[#E7E4DF] bg-white px-4 py-2.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] transition-transform duration-300 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <PriceLine big={false} />
      <a href="#book" className="flex min-h-[44px] items-center rounded-[2px] bg-[#5C3F26] px-5 text-[14px] font-semibold text-white">Request</a>
    </div>
  );
}

// Dark band: email -> lead -> then the PDF download unlocks.
export function PdfBand() {
  const { it, tier } = useItinerary();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [emailed, setEmailed] = useState(false);
  const pdfUrl = `/api/itinerary-pdf?slug=${encodeURIComponent(it.slug)}&tier=${tier}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      const sent = await sendLead({ source: "itinerary-pdf", pageSlug: it.slug, tier, email: f.get("email"), company: f.get("company") });
      setEmailed(!!sent.emailed);
      track("generate_lead", { source: "itinerary-pdf", slug: it.slug, tier });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  return (
    <section id="pdf" aria-labelledby="pdf-title" className="relative flex scroll-mt-16 flex-wrap items-center gap-x-6 gap-y-4 rounded-[2px] border border-line bg-white p-5 text-ink sm:p-7">
      <div className="flex-[1_1_240px]">
        <h2 id="pdf-title" className="font-serif text-[24px] font-medium leading-tight">Take this itinerary with you</h2>
        <p className="mt-1 text-[14px] text-body">The full plan as a PDF.</p>
      </div>
      {state === "done" ? (
        <div role="status" className="flex flex-[1_1_320px] flex-col gap-3">
          <p className="text-[14px] text-body">Your PDF is ready.{emailed && " We have emailed you the link too."}</p>
          <a href={pdfUrl} target="_blank" rel="noopener" className="inline-flex min-h-[48px] w-fit items-center gap-2 rounded-[2px] bg-[#5C3F26] px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-espresso-dark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>
            Download the PDF
          </a>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-[1_1_320px] flex-wrap gap-2">
          <label htmlFor="pdf-email" className="sr-only">Email</label>
          <input id="pdf-email" name="email" type="email" required placeholder="Email address" autoComplete="email" className="min-h-[50px] flex-[1_1_180px] border border-line-strong bg-white px-3.5 text-[14px] text-ink outline-none focus-visible:outline-2 focus-visible:outline-[#7E5B2C]" />
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
          <button disabled={state === "sending"} className="min-h-[50px] rounded-[2px] border border-espresso px-5 text-[14px] font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white disabled:opacity-60">
            {state === "sending" ? "Sending…" : "Get the PDF"}
          </button>
          {state === "error" && <p role="alert" className="basis-full text-[13px] text-[#a3452f]">{error}</p>}
        </form>
      )}
    </section>
  );
}
