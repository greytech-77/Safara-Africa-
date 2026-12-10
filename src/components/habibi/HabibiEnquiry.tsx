"use client";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { CURRENCIES, DEFAULT_CURRENCY, DIAL_CODE, type Currency } from "@/content/habibi";
import { track } from "@/lib/track";
import { BOOK_EVENT } from "./HabibiPackages";

// The Habibi enquiry form, in English or Arabic (right to left). "Book this package" pre-fills the package and currency.
// Posts to /api/enquiry tagged source=habibi-in-serengeti, language, package and currency, so the team replies in the right language.

const TXT = {
  en: {
    title: "Tell us about your trip", intro: "We reply within one working day, in your language.",
    name: "Full name", email: "Email", phone: "Phone / WhatsApp, with country code", country: "Country of residence", choose: "Choose…",
    adults: "Adults", children: "Children", month: "Travel month", notSure: "Not sure yet", pkg: "Package", noPkg: "Not sure yet / tailor-made",
    reply: "Reply in", arabic: "Arabic", english: "English", message: "Anything we should know?", send: "Send enquiry", sending: "Sending…",
    errName: "Please enter your name.", errEmail: "Please enter a valid email address.", errForm: "We could not send your enquiry. Please try again or message us on WhatsApp.",
    done: "Thank you. Our team will reply within one working day.", required: "required",
    other: "Other country",
  },
  ar: {
    title: "أخبرونا عن رحلتكم", intro: "نردّ خلال يوم عمل واحد، وبلغتكم.",
    name: "الاسم الكامل", email: "البريد الإلكتروني", phone: "الهاتف / واتساب، مع رمز الدولة", country: "بلد الإقامة", choose: "اختاروا…",
    adults: "البالغون", children: "الأطفال", month: "شهر السفر", notSure: "لم نحدّد بعد", pkg: "الباقة", noPkg: "لم نحدّد بعد / رحلة مصمّمة",
    reply: "الرد باللغة", arabic: "العربية", english: "الإنجليزية", message: "هل هناك ما يجب أن نعرفه؟", send: "أرسلوا الطلب", sending: "جارٍ الإرسال…",
    errName: "يُرجى كتابة الاسم.", errEmail: "يُرجى كتابة بريد إلكتروني صحيح.", errForm: "تعذّر إرسال طلبكم. يُرجى المحاولة مرة أخرى أو مراسلتنا عبر واتساب.",
    done: "شكرًا لكم. سيردّ فريقنا خلال يوم عمل واحد.", required: "مطلوب",
    other: "بلد آخر",
  },
};

// Gulf and Arab countries first
const COUNTRIES: { en: string; ar: string }[] = [
  { en: "Saudi Arabia", ar: "السعودية" }, { en: "United Arab Emirates", ar: "الإمارات" }, { en: "Qatar", ar: "قطر" },
  { en: "Kuwait", ar: "الكويت" }, { en: "Bahrain", ar: "البحرين" }, { en: "Oman", ar: "عُمان" },
  { en: "Jordan", ar: "الأردن" }, { en: "Egypt", ar: "مصر" }, { en: "Lebanon", ar: "لبنان" }, { en: "Iraq", ar: "العراق" },
  { en: "Morocco", ar: "المغرب" }, { en: "Algeria", ar: "الجزائر" }, { en: "Tunisia", ar: "تونس" }, { en: "Libya", ar: "ليبيا" },
  { en: "Palestine", ar: "فلسطين" }, { en: "Syria", ar: "سوريا" }, { en: "Yemen", ar: "اليمن" }, { en: "Sudan", ar: "السودان" },
];
const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"],
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const field = "block min-h-[48px] w-full rounded-[2px] border border-line-strong bg-white px-4 py-3 text-[16px] text-ink focus:border-ink focus:outline-2 focus:outline-offset-1 focus:outline-ink";
const labelCls = "mb-2 block text-[14px] font-medium text-ink";

export default function HabibiEnquiry({ locale, packages }: { locale: Locale; packages: { id: string; title: { en: string; ar: string } }[] }) {
  const t = TXT[locale];
  const uid = useId();
  const [pkg, setPkg] = useState("");
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY[locale]);
  const [phone, setPhone] = useState("");
  const [reply, setReply] = useState<"Arabic" | "English">(locale === "ar" ? "Arabic" : "English");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<{ name?: string; email?: string; form?: string }>({});
  const nameRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLParagraphElement>(null);

  // remembered currency, and the phone country code it suggests
  useEffect(() => {
    try {
      const saved = localStorage.getItem("habibi-currency") as Currency | null;
      if (saved && CURRENCIES.includes(saved)) setCurrency(saved);
    } catch {}
  }, []);
  useEffect(() => {
    setPhone((p) => (p === "" || Object.values(DIAL_CODE).includes(p.trim()) ? (DIAL_CODE[currency] ? DIAL_CODE[currency] + " " : "") : p));
  }, [currency]);

  // "Book this package" and the currency switch
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ package?: string; currency?: Currency }>).detail ?? {};
      if (d.currency) setCurrency(d.currency);
      if (d.package) {
        setPkg(d.package);
        setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 400);
      }
    };
    window.addEventListener(BOOK_EVENT, on);
    return () => window.removeEventListener(BOOK_EVENT, on);
  }, []);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const errs: typeof errors = {};
    if (!get("name")) errs.name = t.errName;
    if (!EMAIL.test(get("email"))) errs.email = t.errEmail;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const chosen = packages.find((p) => p.id === pkg);
    const monthIdx = MONTHS[locale].indexOf(get("month"));
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"), email: get("email"), phone: get("phone"), country: get("country"),
          trip: chosen ? `Habibi: ${chosen.title.en}` : "Habibi in Serengeti (tailor-made)",
          travellers: `${get("adults") || "0"} adults, ${get("children") || "0"} children`,
          message: get("message"), website: get("website"),
          source: "habibi-in-serengeti", language: locale, package: pkg, currency,
          travelMonth: monthIdx >= 0 ? MONTHS.en[monthIdx] : "", replyLanguage: reply,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      track("generate_lead", { source: "habibi-in-serengeti", package: pkg, currency, language: locale });
      setTimeout(() => doneRef.current?.focus(), 50);
    } catch {
      setState("idle");
      setErrors({ form: t.errForm });
    }
  };

  if (state === "done")
    return <p ref={doneRef} tabIndex={-1} role="status" className="rounded-[4px] bg-linen p-8 text-center font-serif text-[26px] text-ink outline-none">{t.done}</p>;

  const id = (k: string) => `${uid}-${k}`;
  return (
    <form onSubmit={submit} noValidate className="grid gap-5 rounded-[4px] bg-linen p-6 sm:grid-cols-2 sm:p-10">
      <div className="sm:col-span-2">
        <h3 className="font-serif text-[30px] font-medium leading-tight text-ink">{t.title}</h3>
        <p className="mt-1 text-[16px] text-stone">{t.intro}</p>
      </div>

      <div>
        <label htmlFor={id("name")} className={labelCls}>{t.name} <span aria-hidden className="text-gold-dark">*</span></label>
        <input ref={nameRef} id={id("name")} name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? id("name-err") : undefined} className={field} />
        {errors.name && <p id={id("name-err")} className="mt-1.5 text-[14px] text-[#a1301f]">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor={id("email")} className={labelCls}>{t.email} <span aria-hidden className="text-gold-dark">*</span></label>
        <input id={id("email")} name="email" type="email" dir="ltr" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email ? id("email-err") : undefined} className={`${field} text-start`} />
        {errors.email && <p id={id("email-err")} className="mt-1.5 text-[14px] text-[#a1301f]">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor={id("phone")} className={labelCls}>{t.phone}</label>
        <input id={id("phone")} name="phone" type="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${field} text-start`} />
      </div>
      <div>
        <label htmlFor={id("country")} className={labelCls}>{t.country}</label>
        <select id={id("country")} name="country" defaultValue="" className={field}>
          <option value="">{t.choose}</option>
          {COUNTRIES.map((c) => <option key={c.en} value={c.en}>{c[locale]}</option>)}
          <option value="Other">{t.other}</option>
        </select>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor={id("adults")} className={labelCls}>{t.adults}</label>
          <input id={id("adults")} name="adults" type="number" min={1} max={40} defaultValue={2} dir="ltr" className={`${field} text-start`} />
        </div>
        <div>
          <label htmlFor={id("children")} className={labelCls}>{t.children}</label>
          <input id={id("children")} name="children" type="number" min={0} max={40} defaultValue={0} dir="ltr" className={`${field} text-start`} />
        </div>
      </div>
      <div>
        <label htmlFor={id("month")} className={labelCls}>{t.month}</label>
        <select id={id("month")} name="month" defaultValue="" className={field}>
          <option value="">{t.notSure}</option>
          {MONTHS[locale].map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={id("pkg")} className={labelCls}>{t.pkg}</label>
        <select id={id("pkg")} name="package" value={pkg} onChange={(e) => setPkg(e.target.value)} className={field}>
          <option value="">{t.noPkg}</option>
          {packages.map((p) => <option key={p.id} value={p.id}>{p.title[locale]}</option>)}
        </select>
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={labelCls}>{t.reply}</legend>
        <div className="flex gap-2.5">
          {(["Arabic", "English"] as const).map((r) => (
            <button key={r} type="button" aria-pressed={reply === r} onClick={() => setReply(r)}
              className="min-h-[48px] min-w-[120px] rounded-[2px] border border-line-strong bg-white px-4 text-[15px] text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-linen">
              {r === "Arabic" ? t.arabic : t.english}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor={id("message")} className={labelCls}>{t.message}</label>
        <textarea id={id("message")} name="message" rows={4} className={`${field} resize-y`} />
      </div>
      {/* honeypot */}
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        {errors.form && <p role="alert" className="mb-4 text-[15px] text-[#a1301f]">{errors.form}</p>}
        <button type="submit" disabled={state === "sending"} className="inline-flex min-h-[50px] items-center justify-center rounded-[2px] bg-espresso px-8 text-[15px] text-linen transition-colors hover:bg-espresso-dark disabled:opacity-60">
          {state === "sending" ? t.sending : t.send}
        </button>
      </div>
    </form>
  );
}
