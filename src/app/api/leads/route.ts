import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib/seo";

// Leads from the journal (planner, article enquiry, trip match) and itinerary pages (enquiry, PDF download).
// Delivery, in order of preference:
//   1. RESEND_API_KEY set          -> emailed with Resend (same setup as /api/enquiry), to LEADS_TO or ENQUIRY_TO or site.email
//   2. LEADS_WEBHOOK_URL set       -> POSTed as JSON (Zapier, Make, a CRM webhook...)
//   3. neither                     -> logged on the server only
// TODO: connect your CRM here if you use one, and send the Planner PDF to "planner" leads.

const SOURCES = ["planner", "article-enquiry", "trip-match", "itinerary-enquiry", "itinerary-pdf"] as const;
type Source = (typeof SOURCES)[number];
type Lead = {
  name?: string; email: string; travelMonth?: string; travellers?: string; style?: string;
  phone?: string; tier?: string; adults?: string; children?: string; startDate?: string; pdfUrl?: string;
  source: Source; pageSlug: string; utm?: Record<string, string>;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 100 ? String(Math.round(v)) : undefined);

// Simple in-memory rate limit: 5 submissions per IP per 10 minutes (per server instance).
const WINDOW = 10 * 60 * 1000;
const LIMIT = 5;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function validate(raw: Record<string, unknown>): { lead?: Lead; error?: string } {
  const email = str(raw.email, 254);
  if (!email || !EMAIL.test(email)) return { error: "Please enter a valid email address." };
  const source = str(raw.source) as Source | undefined;
  if (!source || !SOURCES.includes(source)) return { error: "Unknown form." };
  const pageSlug = str(raw.pageSlug, 200);
  if (!pageSlug) return { error: "Missing page." };
  const utmRaw = (raw.utm && typeof raw.utm === "object" ? raw.utm : {}) as Record<string, unknown>;
  const utm = Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].flatMap((k) => (str(utmRaw[k]) ? [[k, str(utmRaw[k])!]] : [])),
  );
  return {
    lead: {
      email, source, pageSlug,
      name: str(raw.name, 100), travelMonth: str(raw.travelMonth, 60), travellers: str(raw.travellers, 60), style: str(raw.style, 60),
      phone: str(raw.phone, 40), tier: str(raw.tier, 20), startDate: str(raw.startDate, 20),
      adults: num(raw.adults), children: num(raw.children),
      pdfUrl: str(raw.pdfUrl, 300)?.startsWith("/api/itinerary-pdf?") ? str(raw.pdfUrl, 300) : undefined,
      utm: Object.keys(utm).length ? utm : undefined,
    },
  };
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const LABELS: Record<Source, string> = { planner: "Planner download", "article-enquiry": "Article enquiry", "trip-match": "Trip match", "itinerary-enquiry": "Itinerary enquiry", "itinerary-pdf": "Itinerary PDF download" };

async function deliver(lead: Lead) {
  const rows: [string, string][] = [
    ["Form", LABELS[lead.source]], ["Page", lead.pageSlug], ["Name", lead.name ?? ""], ["Email", lead.email],
    ["Travel month", lead.travelMonth ?? ""], ["Travellers", lead.travellers ?? ""], ["Trip style", lead.style ?? ""],
    ["Phone / WhatsApp", lead.phone ?? ""], ["Start date", lead.startDate ?? ""], ["Level", lead.tier ?? ""],
    ["Adults", lead.adults ?? ""], ["Children", lead.children ?? ""],
    ...Object.entries(lead.utm ?? {}),
  ].filter(([, v]) => v) as [string, string][];

  const key = process.env.RESEND_API_KEY;
  if (key) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM ?? "Safara Website <onboarding@resend.dev>",
        to: [process.env.LEADS_TO ?? process.env.ENQUIRY_TO ?? site.email],
        reply_to: lead.email,
        subject: `${LABELS[lead.source]}: ${lead.name || lead.email} (${lead.pageSlug})`,
        text: rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
        html: `<h2>${esc(LABELS[lead.source])}</h2><table cellpadding="6">${rows.map(([l, v]) => `<tr><td><b>${esc(l)}</b></td><td>${esc(v)}</td></tr>`).join("")}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    if (lead.source === "itinerary-pdf" && lead.pdfUrl) await sendPdfLink(key, lead);
    return;
  }
  const hook = process.env.LEADS_WEBHOOK_URL;
  if (hook) {
    const res = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }) });
    if (!res.ok) throw new Error(`Webhook ${res.status}`);
    return;
  }
  console.log("[leads] No RESEND_API_KEY or LEADS_WEBHOOK_URL set; lead not delivered:\n" + rows.map(([l, v]) => `${l}: ${v}`).join("\n"));
}

// Emails the visitor the link to their itinerary PDF.
async function sendPdfLink(key: string, lead: Lead) {
  const link = `${SITE_URL}${lead.pdfUrl}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM ?? "Safara Website <onboarding@resend.dev>",
      to: [lead.email],
      subject: "Your Safara Africa itinerary (PDF)",
      text: `Thank you for your interest. Download your itinerary here: ${link}

Reply to this email or message us on WhatsApp to start planning.

${site.name}`,
      html: `<p>Thank you for your interest.</p><p><a href="${esc(link)}">Download your itinerary (PDF)</a></p><p>Reply to this email or message us on WhatsApp to start planning.</p><p>${esc(site.name)}</p>`,
    }),
  });
  if (!res.ok) console.error("[leads] PDF email to visitor failed", res.status, await res.text());
}

export async function POST(req: Request) {
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw || typeof raw !== "object") return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  // honeypot: a hidden field real visitors never fill
  if (str(raw.company)) return NextResponse.json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  const { lead, error } = validate(raw);
  if (!lead) return NextResponse.json({ ok: false, error }, { status: 400 });

  try {
    await deliver(lead);
  } catch (e) {
    console.error("[leads] delivery failed", e);
    return NextResponse.json({ ok: false, error: "Sorry, we couldn't send that. Please try WhatsApp or email us." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
