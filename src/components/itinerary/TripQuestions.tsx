"use client";
import { useState } from "react";
import { CalendarDays, Check, ChevronDown, CircleHelp, Heart, MessageCircle, PawPrint, ShieldCheck, Ticket, TreePalm, UserRound, Utensils, type LucideIcon } from "lucide-react";
import type { Faq } from "@/content/journal";
import { REPLY } from "@/content/site";
import { track } from "@/lib/track";
import { Inline } from "@/components/journal/Inline";
import { sendLead } from "@/components/journal/LeadForm";
import { useItinerary } from "./ItineraryState";

// Icon for a question, from its wording. The first rule that matches wins.
const RULES: [RegExp, LucideIcon][] = [
  [/private/i, UserRound],
  [/insurance/i, ShieldCheck],
  [/dietary|food|meals/i, Utensils],
  [/migration|crossing|wildlife/i, PawPrint],
  [/best time|when /i, CalendarDays],
  [/fees|included|price/i, Ticket],
  [/special|honeymoon/i, Heart],
  [/zanzibar|beach/i, TreePalm],
];
const iconFor = (q: string) => RULES.find(([re]) => re.test(q))?.[1] ?? CircleHelp;

function Row({ id, Icon, title, on, toggle, children }: { id: string; Icon: LucideIcon; title: string; on: boolean; toggle: () => void; children: React.ReactNode }) {
  return (
    <div className="px-4 sm:px-6">
      <h3 className="m-0">
        <button type="button" id={`${id}-q`} aria-expanded={on} aria-controls={`${id}-a`} onClick={toggle} className="group flex min-h-[68px] w-full items-center gap-3.5 py-3 text-left text-ink sm:gap-5">
          <span className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-gold text-white" : "bg-tint text-gold"}`}><Icon aria-hidden strokeWidth={1.5} className="size-[21px]" /></span>
          <span className="flex-1 text-pretty font-serif text-[21px] font-medium leading-[1.2] transition-colors group-hover:text-gold-dark md:text-[22px]">{title}</span>
          <ChevronDown aria-hidden strokeWidth={1.5} className={`size-5 shrink-0 text-gold transition-transform duration-300 motion-reduce:transition-none ${on ? "rotate-180" : ""}`} />
        </button>
      </h3>
      {/* the row grows from 0 to its full height, so the answer slides open */}
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden"><div className="pb-6 pl-[58px] pr-1 sm:pl-16 sm:pr-10">{children}</div></div>
      </div>
    </div>
  );
}

// A question of the visitor’s own, sent to us with the trip it is about.
function AskForm({ title }: { title: string }) {
  const { it, tier } = useItinerary();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await sendLead({ source: "itinerary-question", pageSlug: it.slug, tier, message: f.get("message"), email: f.get("email"), company: f.get("company") });
      track("generate_lead", { source: "itinerary-question", slug: it.slug });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  if (state === "done")
    return <p role="status" className="flex gap-2.5 text-[16px] leading-[1.6] text-ink"><Check aria-hidden strokeWidth={2} className="mt-1 size-[18px] shrink-0 text-[#2f7a4f]" />Thank you. We have your question about {title} and will reply {REPLY}.</p>;

  const field = "w-full rounded-[2px] border border-[#CFCBC4] bg-white px-3.5 text-[16px] text-ink";
  const label = "mb-1.5 block text-[14px] text-stone";
  return (
    <form onSubmit={submit} className="relative">
      <label htmlFor="ask-message" className={label}>Your question</label>
      <textarea id="ask-message" name="message" required rows={3} maxLength={2000} className={`${field} block resize-y py-2.5 leading-normal`} />
      <div className="mt-3 flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-[1_1_200px]">
          <label htmlFor="ask-email" className={label}>Email, so we can reply</label>
          <input id="ask-email" name="email" type="email" required autoComplete="email" className={`${field} h-12`} />
        </div>
        <button disabled={state === "sending"} className="h-12 rounded-[2px] border border-espresso px-6 text-[15px] font-semibold text-espresso transition-colors hover:bg-espresso hover:text-white disabled:opacity-60 max-sm:w-full">
          {state === "sending" ? "Sending…" : "Send question"}
        </button>
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state === "error" && <p role="alert" className="mt-3 text-[14px] text-[#a3341f]">{error}</p>}
    </form>
  );
}

// Questions about the trip, one open at a time, with a place to ask your own at the end.
export default function TripQuestions({ faqs, title }: { faqs: Faq[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const row = (i: number) => ({ id: `faq-${i}`, on: open === i, toggle: () => setOpen(open === i ? null : i) });
  return (
    <div className="divide-y divide-line rounded-[2px] border border-line bg-white">
      {faqs.map((f, i) => (
        <Row key={f.q} {...row(i)} Icon={iconFor(f.q)} title={f.q}>
          <p className="text-[16px] leading-[1.7] text-body"><Inline text={f.a} /></p>
        </Row>
      ))}
      <div className="bg-linen">
        <Row {...row(faqs.length)} Icon={MessageCircle} title="Ask us something else"><AskForm title={title} /></Row>
      </div>
    </div>
  );
}
