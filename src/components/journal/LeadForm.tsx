"use client";
import { useState } from "react";
import { track } from "@/lib/track";
import { REPLY } from "@/content/site";

const utm = () => {
  try {
    const q = new URLSearchParams(window.location.search);
    return Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].flatMap((k) => (q.get(k) ? [[k, q.get(k)!]] : [])));
  } catch {
    return {};
  }
};

export async function sendLead(body: Record<string, unknown>) {
  const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, utm: utm() }) });
  const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; ref?: string; emailed?: boolean };
  if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong. Please try again.");
  return data;
}

const input = "w-full border border-[#CFCBC4] bg-white px-3 py-3 text-[16px] text-ink outline-none focus:border-ink";
const MONTHS_ARTICLE = ["January - March", "April - June", "July - October", "November - December", "Flexible"];
const MONTHS_PLANNER = ["Jan - Mar", "Apr - Jun", "Jul - Oct", "Nov - Dec", "Not sure yet"];

// Sticky enquiry box on article pages.
export function ArticleEnquiry({ pageSlug }: { pageSlug: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await sendLead({ source: "article-enquiry", pageSlug, travelMonth: f.get("travelMonth"), travellers: f.get("travellers"), email: f.get("email"), company: f.get("company") });
      track("generate_lead", { source: "article-enquiry", page: pageSlug });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  if (state === "done")
    return (
      <div role="status" className="border-t-[3px] border-[#2f7a4f] bg-[#f3f8f4] p-4 text-[14px] leading-6 text-ink">
        <strong>Thank you.</strong> We will reply by email {REPLY}.
      </div>
    );

  return (
    <form onSubmit={submit} className="flex flex-col gap-3" noValidate={false}>
      <label htmlFor={`m-${pageSlug}`} className="text-[13px] font-semibold">Travel month</label>
      <select id={`m-${pageSlug}`} name="travelMonth" defaultValue="" className={input}>
        <option value="" disabled>Choose a month</option>
        {MONTHS_ARTICLE.map((m) => <option key={m}>{m}</option>)}
      </select>
      <label htmlFor={`t-${pageSlug}`} className="text-[13px] font-semibold">Travellers</label>
      <input id={`t-${pageSlug}`} name="travellers" defaultValue="2 adults" className={input} />
      <label htmlFor={`e-${pageSlug}`} className="text-[13px] font-semibold">Email</label>
      <input id={`e-${pageSlug}`} name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={input} />
      {/* honeypot */}
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state === "error" && <p role="alert" className="text-[13px] text-[#a3341f]">{error}</p>}
      <button disabled={state === "sending"} className="mt-1 min-h-[48px] rounded-[2px] bg-[#5C3F26] px-4 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#6E4D2F] disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Ask for a free proposal"}
      </button>
    </form>
  );
}

// "Ask a planner" on the journal index (dark section): month and question in, a personal reply by email out.
export function PlannerForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const field = "min-h-[52px] border-0 bg-white px-4 py-4 text-[16px] text-ink outline-none focus-visible:outline-2 focus-visible:outline-[#c99a5b]";

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("sending");
    try {
      await sendLead({ source: "planner", pageSlug: "journal", name: f.get("name"), email: f.get("email"), travelMonth: f.get("travelMonth"), message: f.get("message"), company: f.get("company") });
      track("planner_signup", { page: "journal" });
      track("generate_lead", { source: "planner", page: "journal" });
      setState("done");
    } catch (err) {
      setError((err as Error).message);
      setState("error");
    }
  };

  if (state === "done")
    return (
      <p role="status" className="border-l-0 bg-white/10 p-5 text-[15px] leading-7 text-white">
        <strong>Thank you.</strong> We will answer by email {REPLY}.
      </p>
    );

  return (
    <form onSubmit={submit} className="flex flex-wrap gap-2.5">
      <label htmlFor="pl-name" className="sr-only">First name</label>
      <input id="pl-name" name="name" placeholder="First name" autoComplete="given-name" className={`${field} flex-[1_1_160px]`} />
      <label htmlFor="pl-email" className="sr-only">Email</label>
      <input id="pl-email" name="email" type="email" required placeholder="Email address" autoComplete="email" className={`${field} flex-[2_1_220px]`} />
      <label htmlFor="pl-month" className="sr-only">Travel month</label>
      <select id="pl-month" name="travelMonth" defaultValue="" className={`${field} flex-[1_1_160px]`}>
        <option value="" disabled>When are you travelling?</option>
        {MONTHS_PLANNER.map((m) => <option key={m}>{m}</option>)}
      </select>
      <label htmlFor="pl-message" className="sr-only">Your question</label>
      <textarea id="pl-message" name="message" rows={3} placeholder="Your question, for example: is two weeks enough for the Serengeti and Zanzibar with two children?" className={`${field} flex-[1_1_100%]`} />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      {state === "error" && <p role="alert" className="basis-full text-[13px] text-[#f0b8a8]">{error}</p>}
      <button disabled={state === "sending"} className="min-h-[52px] flex-[1_1_100%] bg-[#FDFCFA] px-4 py-4 text-[14px] font-semibold tracking-[0.04em] text-ink transition-colors hover:bg-tint disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send my question"}
      </button>
    </form>
  );
}
