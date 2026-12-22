"use client";
import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { track } from "@/lib/track";
import WhenField from "./WhenField";
import { REPLY } from "@/content/site";
import { BUDGETS, COMFORTS, DESTINATIONS, TRAVELLING } from "@/content/enquiry-options";

// Booking enquiry form for /contact. Posts JSON to /api/enquiry (emailed with Resend).
// Destination, comfort and "travelling as" can arrive pre-selected (?trip=, ?destination= or ?style=), and the journey title is sent along with it.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const input =
  "block min-h-[48px] w-full rounded-[2px] border bg-[#FDFCFA] px-4 py-3 text-[16px] text-ink placeholder:text-[#6B665E] transition-colors focus:border-[#8A6532] focus:outline-2 focus:outline-offset-1 focus:outline-[#8A6532]";
const labelCls = "mb-2 block text-[14px] font-medium text-ink";
const legendCls = "mb-6 w-full border-b border-[#E7E4DF] pb-3 font-serif text-[26px] font-medium text-ink";

type Errors = { name?: string; email?: string; form?: string };

function Field({ id, label, required, error, children }: { id: string; label: string; required?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}{required && <span aria-hidden className="text-gold-dark"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[13px] text-[#a1301f]">{error}</p>}
    </div>
  );
}

// single-choice button group (real buttons with aria-pressed); clicking the chosen one clears it
function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  const id = useId();
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className={labelCls}>{label}</p>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {options.map((o) => {
          const on = value === o;
          return (
            <button key={o} type="button" aria-pressed={on} onClick={() => onChange(on ? "" : o)}
              className={`min-h-[48px] rounded-[2px] border px-3 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6532] ${
                on ? "border-ink bg-ink text-linen" : "border-line-strong bg-white text-ink hover:border-ink"
              }`}>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function EnquiryForm({ defaultDestination = "", trip = "", tripLabel = "Journey you were looking at", defaultComfort = "", defaultTravelling = "" }: { defaultDestination?: string; trip?: string; tripLabel?: string; defaultComfort?: string; defaultTravelling?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [comfort, setComfort] = useState(defaultComfort);
  const [travelling, setTravelling] = useState(defaultTravelling);
  const [budget, setBudget] = useState("");
  const [ref, setRef] = useState("");
  const [formKey, setFormKey] = useState(0);
  const doneRef = useRef<HTMLDivElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please enter your name.";
    if (!EMAIL.test(data.email?.trim() ?? "")) next.email = "Please enter a valid email address.";
    setErrors(next);
    if (next.name || next.email) {
      (form.elements.namedItem(next.name ? "name" : "email") as HTMLInputElement | null)?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, comfort, travelling, budget }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: Errors; ref?: string };
      if (!res.ok || !body.ok) {
        setErrors({ ...(body.errors ?? {}), form: body.error ?? (body.errors ? undefined : "Something went wrong. Please try again, or email us.") });
        setState("idle");
        return;
      }
      setRef(body.ref ?? "");
      track("generate_lead", { source: "contact" });
      setState("done");
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setErrors({ form: "We could not reach the server. Please check your connection and try again." });
      setState("idle");
    }
  }

  function reset() {
    setErrors({});
    setComfort("");
    setTravelling("");
    setBudget("");
    setFormKey((k) => k + 1);
    setState("idle");
  }

  if (state === "done")
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
        <p className="hand text-[48px] text-gold-dark">Asante sana</p>
        <h2 className="mt-4 font-serif text-[40px] font-medium leading-tight text-ink">Your journey has begun</h2>
        <p className="mx-auto mt-4 max-w-[460px] text-[16px] leading-[1.7] text-[#4A4F57]">
          Thank you. A safari consultant will reply {REPLY} with ideas and a free, no-obligation quote.
          {ref && <> Your reference is <strong className="whitespace-nowrap font-medium text-ink">{ref}</strong>.</>}
        </p>
        <button type="button" onClick={reset}
          className="mt-8 min-h-[48px] rounded-[2px] border border-line-strong px-7 text-[15px] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6532]">
          Send another enquiry
        </button>
      </div>
    );

  const bad = (k: "name" | "email") => (errors[k] ? "border-[#a1301f]" : "border-[#E7E4DF]");

  return (
    <form key={formKey} onSubmit={onSubmit} noValidate className="flex flex-col gap-10">
      {/* honeypot: hidden from people, bots fill it */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {/* an experience arrives as "Add to my safari: …", so the team reads it as an add-on */}
      {trip && <input type="hidden" name="trip" value={tripLabel === "Journey you were looking at" ? trip : `${tripLabel}: ${trip}`} />}

      <fieldset>
        <legend className={legendCls}>1. About you</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="enq-name" label="Full name" required error={errors.name}>
            <input id="enq-name" name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "enq-name-error" : undefined} className={`${input} ${bad("name")}`} />
          </Field>
          <Field id="enq-email" label="Email" required error={errors.email}>
            <input id="enq-email" name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "enq-email-error" : undefined} className={`${input} ${bad("email")}`} />
          </Field>
          <Field id="enq-phone" label="Phone / WhatsApp">
            <input id="enq-phone" name="phone" type="tel" autoComplete="tel" className={`${input} border-[#E7E4DF]`} />
          </Field>
          <Field id="enq-country" label="Country">
            <input id="enq-country" name="country" autoComplete="country-name" className={`${input} border-[#E7E4DF]`} />
          </Field>
        </div>
      </fieldset>

      <fieldset>
        <legend className={legendCls}>2. Your journey</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="enq-destination" label="Destination">
            <div className="relative">
              <select id="enq-destination" name="destination" defaultValue={defaultDestination} className={`${input} appearance-none border-[#E7E4DF] pr-10`}>
                <option value="">Choose a destination</option>
                {DESTINATIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
              <ChevronDown aria-hidden size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink" />
            </div>
          </Field>
          <WhenField id="enq-date" name="when" input={`${input} border-[#E7E4DF]`} label={labelCls} />
          <Field id="enq-days" label="Number of days">
            <input id="enq-days" name="days" type="number" inputMode="numeric" min={1} max={60} placeholder="e.g. 10" className={`${input} border-[#E7E4DF]`} />
          </Field>
          <Field id="enq-travellers" label="Travellers">
            <input id="enq-travellers" name="travellers" placeholder="e.g. 2 adults, 1 child" className={`${input} border-[#E7E4DF]`} />
          </Field>
        </div>
        {trip && <p className="mt-4 text-[14px] text-[#4A4F57]">{tripLabel}: <strong className="font-semibold text-ink">{trip}</strong></p>}

        <div className="mt-8 flex flex-col gap-7">
          <Choice label="Comfort" options={COMFORTS} value={comfort} onChange={setComfort} />
          <Choice label="Travelling as" options={TRAVELLING} value={travelling} onChange={setTravelling} />
          <Choice label="Budget per person (excl. flights)" options={BUDGETS} value={budget} onChange={setBudget} />
          <Field id="enq-message" label="What would you love to see?">
            <textarea id="enq-message" name="message" rows={5} placeholder="River crossings, a balloon over Serengeti, slow days on Zanzibar…" className={`${input} border-[#E7E4DF] resize-y`} />
          </Field>
        </div>
      </fieldset>

      <div>
        {errors.form && <p role="alert" className="mb-4 text-[14px] text-[#a1301f]">{errors.form}</p>}
        <button type="submit" disabled={state === "sending"}
          className="min-h-[56px] w-full rounded-[2px] bg-accent px-6 text-[16px] text-white transition-colors hover:bg-ochre-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6532] disabled:cursor-wait disabled:opacity-70">
          {state === "sending" ? "Sending…" : "Send my enquiry"}
        </button>
        <p className="mt-3 text-center text-[13px] text-[#6B665E]">Free and no-obligation. We use your details only to answer you.</p>
      </div>
    </form>
  );
}
