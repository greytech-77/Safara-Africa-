import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { BUDGETS, DESTINATIONS, STYLES } from "@/content/enquiry-options";

// Booking enquiries from /contact, sent by email with Resend (https://resend.com), the same setup as /api/leads.
// Set these in .env.local (or your host's environment settings):
//   RESEND_API_KEY=re_xxx
//   ENQUIRY_TO_EMAIL=you@yourdomain.com     (where enquiries go; falls back to ENQUIRY_TO, then site.email)
//   ENQUIRY_FROM="Safara Website <web@yourdomain.com>"  (a sender on a domain verified in Resend)
// Without RESEND_API_KEY the enquiry is only logged on the server.
// (zod is not installed, so the payload is checked by hand below.)

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

// label, key, max length; only filled fields are emailed
const FIELDS: [string, string, number][] = [
  ["Name", "name", 120], ["Email", "email", 254], ["Phone / WhatsApp", "phone", 40], ["Country", "country", 80],
  ["Destination", "destination", 40], ["Journey", "trip", 160], ["Preferred start date", "startDate", 20], ["Number of days", "days", 10],
  ["Travellers", "travellers", 120], ["Travel style", "style", 40], ["Budget per person (excl. flights)", "budget", 20], ["What they would love to see", "message", 4000],
  // tags sent by the Habibi in Serengeti page, so the team knows to reply in Arabic
  ["Source", "source", 40], ["Page language", "language", 5], ["Package", "package", 60], ["Currency", "currency", 5],
  ["Travel month", "travelMonth", 20], ["Reply in", "replyLanguage", 20],
];
const SOURCES = ["habibi-in-serengeti"];
const LANGS = ["en", "ar"];
const CURRENCIES = ["USD", "SAR", "AED", "QAR"];

// Simple in-memory rate limit: 5 enquiries per IP per 10 minutes (per server instance).
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw || typeof raw !== "object") return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  if (str(raw.website)) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field

  const data: Record<string, string> = {};
  for (const [, key, max] of FIELDS) data[key] = str(raw[key], max);

  const errors: Record<string, string> = {};
  if (!data.name) errors.name = "Please enter your name.";
  if (!EMAIL.test(data.email)) errors.email = "Please enter a valid email address.";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 });
  // keep the choice lists honest
  if (data.destination && !DESTINATIONS.includes(data.destination)) data.destination = "";
  if (data.style && !STYLES.includes(data.style)) data.style = "";
  if (data.budget && !BUDGETS.includes(data.budget)) data.budget = "";
  if (data.days && !/^\d{1,3}$/.test(data.days)) data.days = "";
  if (data.startDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.startDate)) data.startDate = "";

  if (data.source && !SOURCES.includes(data.source)) data.source = "";
  if (data.language && !LANGS.includes(data.language)) data.language = "";
  if (data.currency && !CURRENCIES.includes(data.currency)) data.currency = "";
  if (data.package && !/^[a-z0-9-]+$/.test(data.package)) data.package = "";

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many enquiries. Please try again in a few minutes." }, { status: 429 });

  const rows = FIELDS.filter(([, k]) => data[k]).map(([label, k]) => [label, data[k]]);
  const text = rows.map(([l, v]) => `${l}: ${v}`).join("\n");
  const html = `<h2>New enquiry from ${esc(data.name)}</h2><table cellpadding="6">${rows
    .map(([l, v]) => `<tr><td valign="top"><b>${esc(l)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("")}</table>`;

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    // TODO (owner): add RESEND_API_KEY and ENQUIRY_TO_EMAIL to send these by email instead of only logging them.
    console.log("[enquiry] RESEND_API_KEY not set, enquiry not emailed:\n" + text);
    return NextResponse.json({ ok: true });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? "Safara Website <onboarding@resend.dev>",
      to: [process.env.ENQUIRY_TO_EMAIL ?? process.env.ENQUIRY_TO ?? site.email],
      reply_to: data.email,
      subject: `${data.source === "habibi-in-serengeti" ? `[Habibi${data.replyLanguage === "Arabic" ? " · reply in Arabic" : ""}] ` : ""}Website enquiry: ${data.trip || data.destination || "tailor-made trip"} – ${data.name}`,
      text,
      html,
    }),
  });
  if (!res.ok) {
    console.error("[enquiry] email failed", res.status, await res.text());
    return NextResponse.json({ ok: false, error: "We could not send your enquiry. Please email us instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
