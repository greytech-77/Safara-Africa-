import { NextResponse } from "next/server";
import { BUDGETS, COMFORTS, DESTINATIONS, TRAVELLING } from "@/content/enquiry-options";
import { clientIp, deliver, EMAIL, enquiryConfirmation, limited, str } from "@/lib/deliver";

// Enquiries from /contact (and /habibi-in-serengeti). Delivery and settings: src/lib/deliver.ts.

// label, key, max length; only filled fields are sent
const FIELDS: [string, string, number][] = [
  ["Name", "name", 120], ["Email", "email", 254], ["Phone / WhatsApp", "phone", 40], ["Country", "country", 80],
  ["Destination", "destination", 40], ["Journey", "trip", 160], ["When", "when", 40], ["Start date", "startDate", 20], ["Number of days", "days", 10],
  ["Travellers", "travellers", 120], ["Comfort", "comfort", 20], ["Travelling as", "travelling", 20], ["Budget per person (excl. flights)", "budget", 20], ["What they would love to see", "message", 4000],
  // tags sent by the Habibi in Serengeti page, so the team knows to reply in Arabic
  ["Source", "source", 40], ["Page language", "language", 5], ["Package", "package", 60], ["Currency", "currency", 5],
  ["Travel month", "travelMonth", 20], ["Reply in", "replyLanguage", 20],
];
const ALLOWED: Record<string, string[] | RegExp> = {
  destination: DESTINATIONS, comfort: COMFORTS, travelling: TRAVELLING, budget: BUDGETS, days: /^\d{1,3}$/, startDate: /^\d{4}-\d{2}-\d{2}$/,
  source: ["habibi-in-serengeti"], language: ["en", "ar"], currency: ["USD", "SAR", "AED", "QAR"], package: /^[a-z0-9-]+$/,
};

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
  // drop any value that is not one of the form’s own choices
  for (const [key, rule] of Object.entries(ALLOWED)) {
    if (data[key] && !(Array.isArray(rule) ? rule.includes(data[key]) : rule.test(data[key]))) data[key] = "";
  }

  if (limited(clientIp(req))) return NextResponse.json({ ok: false, error: "Too many enquiries. Please try again in a few minutes." }, { status: 429 });

  const habibi = data.source === "habibi-in-serengeti" ? `[Habibi${data.replyLanguage === "Arabic" ? " · reply in Arabic" : ""}] ` : "";
  const result = await deliver({
    source: data.source || "contact",
    subject: `${habibi}Website enquiry: ${data.trip || data.destination || "tailor-made trip"} - ${data.name}`,
    name: data.name, email: data.email,
    rows: FIELDS.map(([label, key]) => [label, data[key]]),
    confirm: enquiryConfirmation(data.trip),
  });
  if (!result.ok) return NextResponse.json({ ok: false, error: result.error }, { status: result.reason === "not-configured" ? 503 : 502 });
  return NextResponse.json({ ok: true, ref: result.ref });
}
