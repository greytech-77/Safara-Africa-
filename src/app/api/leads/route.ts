import { NextResponse } from "next/server";
import { clientIp, deliver, EMAIL, enquiryConfirmation, limited, str, type Delivery } from "@/lib/deliver";
import { getItinerary } from "@/content/itineraries";
import { SITE_URL } from "@/lib/seo";

// Short forms: trip requests and PDFs on itinerary pages, the journal forms and the newsletter.
// Delivery and settings: src/lib/deliver.ts.
const LABELS = {
  planner: "Planning question (journal)", "article-enquiry": "Article enquiry", "trip-match": "Trip match",
  "itinerary-enquiry": "Trip request", "itinerary-question": "Question about a trip", "itinerary-pdf": "Itinerary PDF", newsletter: "Newsletter sign-up",
} as const;
type Source = keyof typeof LABELS;

const count = (v: unknown) => (typeof v === "number" && Number.isFinite(v) && v >= 0 && v < 100 ? String(Math.round(v)) : "");
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

export async function POST(req: Request) {
  const raw = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!raw || typeof raw !== "object") return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  if (str(raw.company)) return NextResponse.json({ ok: true }); // honeypot

  const email = str(raw.email, 254);
  const source = str(raw.source) as Source;
  const pageSlug = str(raw.pageSlug);
  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  if (!Object.hasOwn(LABELS, source) || !pageSlug) return NextResponse.json({ ok: false, error: "Unknown form." }, { status: 400 });
  if (limited(clientIp(req))) return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });

  const name = str(raw.name, 100);
  const it = source.startsWith("itinerary-") ? getItinerary(pageSlug) : undefined;
  const trip = it ? [it.title, it.titleAccent].filter(Boolean).join(" ") : "";
  const tier = ["midrange", "luxury", "exclusive"].includes(str(raw.tier)) ? str(raw.tier) : "";
  const utm = (raw.utm && typeof raw.utm === "object" ? raw.utm : {}) as Record<string, unknown>;

  let confirm: Delivery["confirm"];
  if (source === "itinerary-pdf" && it)
    confirm = {
      subject: "Your safari itinerary (PDF)",
      lines: [`Thank you for your interest in ${trip}. Your itinerary is ready to download below.`, "To change dates, camps or length, just reply to this email."],
      link: { label: "Download your itinerary (PDF)", href: `${SITE_URL}/api/itinerary-pdf?slug=${it.slug}${tier ? `&tier=${tier}` : ""}` },
    };
  else if (source === "newsletter")
    confirm = { subject: "You are on our list", lines: ["Thank you for signing up. We write a few times a year with seasons, new trips and practical advice.", "To stop, reply to any email with the word STOP and we will remove you."] };
  else confirm = enquiryConfirmation(trip);

  const result = await deliver({
    source, name, email,
    subject: `${LABELS[source]}: ${name || email}${trip ? ` - ${trip}` : ""}`,
    rows: [
      ["Form", LABELS[source]], ["Page", pageSlug], ["Trip", trip], ["Name", name], ["Email", email], ["Phone / WhatsApp", str(raw.phone, 40)],
      ["When", str(raw.travelMonth, 60)], ["Start date", str(raw.startDate, 20)], ["Travellers", str(raw.travellers, 60)],
      ["Adults", count(raw.adults)], ["Children", count(raw.children)], ["Level", tier], ["Trip style", str(raw.style, 60)],
      ["Question", str(raw.message, 2000)],
      ...UTM.map((k): [string, string] => [k, str(utm[k])]),
    ],
    confirm,
  });
  if (!result.ok) return NextResponse.json({ ok: false, error: result.error }, { status: result.reason === "not-configured" ? 503 : 502 });
  return NextResponse.json({ ok: true, ref: result.ref, emailed: result.emailedVisitor });
}
