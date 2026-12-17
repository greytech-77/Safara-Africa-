// Delivers every form on the site (contact, trip request, journal, PDF, newsletter). Server only.
// Two channels, used together when both are set in .env.local or your host's settings:
//   RESEND_API_KEY       emails the team, and sends the visitor a confirmation
//   LEADS_WEBHOOK_URL    adds a row to your enquiry sheet (docs/enquiry-sheet.gs) or any CRM webhook
// A form only says "thank you" when at least one channel accepted the enquiry.
import { REPLY, site } from "@/content/site";

export type Row = [label: string, value: string];
export type Delivery = {
  source: string; //        e.g. "contact", "itinerary-enquiry"
  subject: string; //       subject of the team email
  name?: string;
  email: string;
  rows: Row[]; //           everything the visitor sent
  // Confirmation email to the visitor. Leave out for none.
  confirm?: { subject: string; lines: string[]; link?: { label: string; href: string } };
};
export type Result = { ok: true; ref: string; emailedVisitor: boolean } | { ok: false; reason: "not-configured" | "failed"; error: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Short reference the visitor and the team can both quote, e.g. SAF-261210-K7PQ
function newRef() {
  const d = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return `SAF-${d}-${Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => chars[n % chars.length]).join("")}`;
}

async function post(url: string, body: unknown, headers: Record<string, string> = {}) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  const { host } = new URL(url);
  // Google Apps Script answers 200 even when the script fails, so its reply must say ok
  const refused = host === "script.google.com" ? !/"ok":\s*true/.test(text) : /^\s*\{\s*"ok":\s*false/.test(text);
  if (!res.ok || refused) throw new Error(`${host} answered ${res.status}: ${text.slice(0, 300)}`);
}

const sendEmail = (key: string, mail: { to: string; replyTo?: string; subject: string; text: string; html: string }) =>
  post(
    "https://api.resend.com/emails",
    {
      from: process.env.ENQUIRY_FROM || "Safara Website <onboarding@resend.dev>",
      to: [mail.to], ...(mail.replyTo ? { reply_to: mail.replyTo } : {}),
      subject: mail.subject.replace(/[\r\n]+/g, " "), text: mail.text, html: mail.html,
    },
    { Authorization: `Bearer ${key}` },
  );

const contactUs = `Please email us at ${site.email}.`;

export async function deliver(d: Delivery): Promise<Result> {
  const key = process.env.RESEND_API_KEY;
  const hook = process.env.LEADS_WEBHOOK_URL;
  if (!key && !hook) {
    console.error("[forms] RESEND_API_KEY and LEADS_WEBHOOK_URL are both empty: enquiries cannot be delivered. See README.");
    return { ok: false, reason: "not-configured", error: `Our form is not available right now. ${contactUs}` };
  }

  const ref = newRef();
  const rows: Row[] = [["Reference", ref], ...d.rows.filter(([, v]) => v)];
  const team = process.env.ENQUIRY_TO || site.email;

  const jobs: [string, Promise<void>][] = [];
  if (key)
    jobs.push(["email", sendEmail(key, {
      to: team, replyTo: d.email, subject: `${d.subject} [${ref}]`,
      text: rows.map(([l, v]) => `${l}: ${v}`).join("\n"),
      html: `<h2>${esc(d.subject)}</h2><table cellpadding="6">${rows.map(([l, v]) => `<tr><td valign="top"><b>${esc(l)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
    })]);
  if (hook)
    jobs.push(["webhook", post(hook, {
      secret: process.env.LEADS_WEBHOOK_SECRET || "", ref, receivedAt: new Date().toISOString(), source: d.source,
      name: d.name ?? "", email: d.email, details: Object.fromEntries(rows.slice(1)),
    })]);

  const done = await Promise.allSettled(jobs.map(([, p]) => p));
  done.forEach((r, i) => { if (r.status === "rejected") console.error(`[forms] ${ref} ${jobs[i][0]} failed:`, r.reason); });
  if (!done.some((r) => r.status === "fulfilled")) return { ok: false, reason: "failed", error: `We could not send that. ${contactUs}` };

  // The confirmation is a courtesy: if it fails, the enquiry is still safe with the team.
  let emailedVisitor = false;
  if (key && d.confirm) {
    const hello = d.name ? `Hello ${d.name},` : "Hello,";
    const sign = [site.name, site.email];
    const { lines, link, subject } = d.confirm;
    try {
      await sendEmail(key, {
        to: d.email, replyTo: team, subject,
        text: [hello, ...lines, ...(link ? [`${link.label}: ${link.href}`] : []), `Your reference: ${ref}`, sign.join("\n")].join("\n\n"),
        html: [hello, ...lines].map((l) => `<p>${esc(l)}</p>`).join("") + (link ? `<p><a href="${esc(link.href)}">${esc(link.label)}</a></p>` : "") + `<p>Your reference: <b>${ref}</b></p><p>${sign.map(esc).join("<br>")}</p>`,
      });
      emailedVisitor = true;
    } catch (e) {
      console.error(`[forms] ${ref} confirmation to the visitor failed:`, e);
    }
  }
  return { ok: true, ref, emailedVisitor };
}

// What a visitor gets after any trip enquiry.
export const enquiryConfirmation = (about?: string) => ({
  subject: "We have your safari enquiry",
  lines: [
    `Thank you for writing to us${about ? ` about ${about}` : ""}. Your enquiry has reached our team, and a consultant will reply ${REPLY} with first ideas and any questions.`,
    "It is free and there is nothing to pay now. If you think of something to add, such as dates, ages or places you would love to see, just reply to this email.",
  ],
});

// ---------- shared by the API routes ----------
export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");
export const clientIp = (req: Request) => (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";

// In-memory rate limit: 5 submissions per IP per 10 minutes, per server instance.
const WINDOW = 10 * 60 * 1000;
const hits = new Map<string, number[]>();
export function limited(ip: string) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}
