// Branded itinerary PDF: /api/itinerary-pdf?slug=...&tier=midrange|luxury|exclusive
// Uses @react-pdf/renderer with its built-in Times (headings) and Helvetica (text), so no font downloads are needed.
import fs from "node:fs";
import path from "node:path";
import { Document, Page, Text, View, Image, StyleSheet, Font, renderToBuffer } from "@react-pdf/renderer";
import { getItinerary, tiersOf, TIER_LABEL, TIER_NOTE, pricedSizes, usd, type Tier } from "@/content/itineraries";
import { REPLY, site } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const runtime = "nodejs";

// never break words across lines (e.g. "Zanz-ibar")
Font.registerHyphenationCallback((word) => [word]);

const C = { ink: "#2B2620", dark: "#5C3F26", gold: "#8A6532", goldText: "#8A6532", grey: "#4a4f57", muted: "#6b665e", tint: "#F3F2F0", line: "#E7E4DF" };
const s = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 56, paddingHorizontal: 48, fontFamily: "Helvetica", fontSize: 10, color: C.ink, lineHeight: 1.5 },
  cover: { padding: 0, backgroundColor: C.dark, color: "#ffffff" },
  coverInner: { padding: 56, flexGrow: 1, justifyContent: "space-between" },
  eyebrow: { fontSize: 8, letterSpacing: 2, color: C.gold, marginBottom: 10 },
  coverEyebrow: { fontSize: 8, letterSpacing: 2, color: "#FDFCFA", marginBottom: 10 },
  h1: { fontFamily: "Times-Roman", fontSize: 34, lineHeight: 1.1 },
  accent: { fontFamily: "Times-Italic", color: "#FDFCFA" },
  h2: { fontFamily: "Times-Roman", fontSize: 20, marginBottom: 10, marginTop: 18 },
  small: { fontSize: 8.5, color: C.muted },
  row: { flexDirection: "row" },
  chip: { backgroundColor: C.tint, paddingVertical: 2, paddingHorizontal: 6, marginRight: 6, fontSize: 8.5 },
  day: { borderTopWidth: 1, borderTopColor: C.line, paddingVertical: 10 },
  dayLabel: { width: 62, fontSize: 8, color: C.goldText, letterSpacing: 1, fontFamily: "Helvetica-Bold" },
  dayTitle: { fontFamily: "Times-Roman", fontSize: 14 },
  th: { backgroundColor: C.dark, color: "#ffffff", padding: 6, fontFamily: "Helvetica-Bold", fontSize: 8.5 },
  td: { padding: 6, borderBottomWidth: 1, borderBottomColor: C.line, fontSize: 9 },
});

// the built-in PDF fonts have no arrow glyph
const t = (x: string) => x.replace(/\s*→\s*/g, " - ");

// Images are handed to the PDF as data (a file path is read as a web address on Windows).
// From the disk when the file is there, otherwise from the site itself: on Vercel the public folder is
// served by the CDN and is not inside the function.
type PdfImage = { data: Buffer; format: "png" | "jpg" };
const loadImage = async (src: string | undefined, origin: string): Promise<PdfImage | undefined> => {
  if (!src || !src.startsWith("/")) return undefined;
  const ext = path.extname(src).toLowerCase();
  const format = ext === ".png" ? "png" : ext === ".jpg" || ext === ".jpeg" ? "jpg" : null;
  if (!format) return undefined;
  try {
    const p = path.join(process.cwd(), "public", src);
    if (fs.existsSync(p)) return { data: fs.readFileSync(p), format };
    const r = await fetch(origin + src);
    if (r.ok) return { data: Buffer.from(await r.arrayBuffer()), format };
  } catch {}
  return undefined;
};

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = url.searchParams;
  const it = getItinerary(q.get("slug") ?? "");
  if (!it) return new Response("Itinerary not found", { status: 404 });
  const tiers = tiersOf(it);
  const tier = (tiers.includes(q.get("tier") as Tier) ? q.get("tier") : tiers.find((x) => it.rates.some((r) => r.tier === x && Object.keys(r.perPerson).length)) ?? tiers[0]) as Tier;
  // the new logo: white on the brown cover, brown in the footer of the other pages (public/brand, 859x246 and 931x268)
  const [logoWhite, logoDark] = await Promise.all([loadImage("/brand/logo-wildebeest-white.png", url.origin), loadImage("/brand/logo-wildebeest.png", url.origin)]);
  let cover: PdfImage | undefined;
  for (const h of it.heroImages) if ((cover = await loadImage(h.src, url.origin))) break;
  const price = (t: Tier, g: number) => {
    const v = it.rates.find((r) => r.tier === t)?.perPerson[g];
    return typeof v === "number" ? usd(v) : "On request";
  };
  const sizes = pricedSizes(it);
  const from = it.rates.find((r) => r.tier === tier)?.perPerson[2];
  const footer = (
    <>
      <Text fixed style={{ position: "absolute", bottom: 24, left: 48, fontSize: 7.5, color: C.muted }}>{[site.name, site.phone, site.email].filter(Boolean).join(" · ")}</Text>
      {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image, not an HTML img */}
      {logoDark && <Image fixed src={logoDark} style={{ position: "absolute", bottom: 18, right: 48, width: 70, height: 70 * 268 / 931 }} />}
    </>
  );

  const doc = (
    <Document title={`${it.title}${it.titleAccent ? " " + it.titleAccent : ""}`} author={site.name} subject="Tailor-made itinerary">
      {/* cover */}
      <Page size="A4" style={[s.page, s.cover]}>
        {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image, not an HTML img */}
        {cover && <Image src={cover} style={{ height: 300, objectFit: "cover" }} />}
        <View style={s.coverInner}>
          <View>
            {/* eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image, not an HTML img */}
            {logoWhite && <Image src={logoWhite} style={{ width: 170, height: 170 * 246 / 859, marginBottom: 26 }} />}
            <Text style={s.coverEyebrow}>PRIVATE TAILOR-MADE ITINERARY · {TIER_LABEL[tier].toUpperCase()}</Text>
            <Text style={s.h1}>{it.title}{it.titleAccent ? " " : ""}<Text style={s.accent}>{it.titleAccent ?? ""}</Text></Text>
            <Text style={{ marginTop: 16, fontSize: 10.5, color: "#c3cad4", lineHeight: 1.6 }}>{it.overview}</Text>
          </View>
          <View style={[s.row, { flexWrap: "wrap", marginTop: 24 }]}>
            {[[`${it.days} days · ${it.nights} nights`], [`Best: ${it.bestMonths}`], ["Private · daily departures"], [from ? `From ${usd(from)} per person` : "Price on request"]].map(([t]) => (
              <Text key={t} style={{ marginRight: 18, marginBottom: 6, fontSize: 9, color: "#e8ebef" }}>{t}</Text>
            ))}
          </View>
          <Text style={{ fontSize: 9, color: "#c3cad4" }}>{site.name} · Tanzania · {SITE_URL.replace(/^https?:\/\//, "")}</Text>
        </View>
      </Page>

      {/* route + days */}
      <Page size="A4" style={s.page}>
        {footer}
        <Text style={s.eyebrow}>YOUR ROUTE</Text>
        <View style={[s.row, { flexWrap: "wrap", borderWidth: 1, borderColor: C.line }]}>
          {it.route.map((r, i) => (
            <View key={i} style={{ width: "33.33%", padding: 8, borderRightWidth: 1, borderBottomWidth: 1, borderColor: C.line }}>
              <Text style={{ fontSize: 7.5, color: C.goldText, letterSpacing: 1 }}>{r.nights ? `${r.nights} ${r.nights === 1 ? "NIGHT" : "NIGHTS"}` : "VISIT"}</Text>
              <Text style={{ fontFamily: "Times-Roman", fontSize: 13 }}>{r.place}</Text>
              {r.transfer ? <Text style={s.small}>{r.transfer}</Text> : null}
            </View>
          ))}
        </View>

        <Text style={s.h2}>Day by day</Text>
        {it.dayPlan.map((d) => {
          const options = d.stays[tier] ?? Object.values(d.stays)[0] ?? [];
          return (
            <View key={d.label} style={s.day} wrap={false}>
              <View style={s.row}>
                <Text style={s.dayLabel}>{d.label.toUpperCase()}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={s.dayTitle}>{t(d.title)}</Text>
                  <Text style={s.small}>{t(d.location)}</Text>
                  <Text style={{ marginTop: 4, color: C.grey }}>{t(d.text)}</Text>
                  <View style={[s.row, { marginTop: 5, flexWrap: "wrap" }]}>
                    {d.meals.length ? <Text style={s.chip}>Meals: {d.meals.join(" · ")}</Text> : null}
                    {d.transfer ? <Text style={s.chip}>{d.transfer}</Text> : null}
                    {options.length ? <Text style={s.chip}>Tonight: {[...new Set(options.map((o) => o.name))].join(" or ")}</Text> : null}
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </Page>

      {/* prices + inclusions + contact */}
      <Page size="A4" style={s.page}>
        {footer}
        {sizes.length > 0 ? (
          <>
        <Text style={[s.h2, { marginTop: 0 }]}>Prices per person (USD)</Text>
        <Text style={[s.small, { marginBottom: 8 }]}>Per person sharing, private vehicle, park fees included. A guide price; your written quote confirms it.</Text>
        <View style={s.row}>
          <Text style={[s.th, { width: "28%" }]}>Level</Text>
          {sizes.map((g) => <Text key={g} style={[s.th, { width: `${72 / sizes.length}%` }]}>{g} {g === 1 ? "guest" : "guests"}</Text>)}
        </View>
        {it.rates.map((r) => (
          <View key={r.tier} style={[s.row, r.tier === tier ? { backgroundColor: "#F3F2F0" } : {}]}>
            <Text style={[s.td, { width: "28%", fontFamily: "Helvetica-Bold" }]}>{TIER_LABEL[r.tier]} <Text style={{ fontFamily: "Helvetica", color: C.muted }}>· {TIER_NOTE[r.tier]}</Text></Text>
            {sizes.map((g) => <Text key={g} style={[s.td, { width: `${72 / sizes.length}%` }]}>{price(r.tier, g)}</Text>)}
          </View>
        ))}
          </>
        ) : (
          <>
            <Text style={[s.h2, { marginTop: 0 }]}>Price</Text>
            <Text>The price depends on your dates, your group and the camps you choose. Send us your dates and we will write back {REPLY} with a price per person, park fees included.</Text>
          </>
        )}

        <View style={[s.row, { marginTop: 18 }]}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={s.h2}>Included</Text>
            {it.included.map((x) => <Text key={x} style={{ marginBottom: 4 }}>+  {x}</Text>)}
          </View>
          <View style={{ flex: 1, paddingLeft: 12 }}>
            <Text style={s.h2}>Not included</Text>
            {it.excluded.map((x) => <Text key={x} style={{ marginBottom: 4 }}>-  {x}</Text>)}
          </View>
        </View>

        <View style={{ marginTop: 28, backgroundColor: C.dark, color: "#ffffff", padding: 20 }}>
          <Text style={{ fontFamily: "Times-Roman", fontSize: 18 }}>Ready to plan this trip?</Text>
          <Text style={{ marginTop: 6, color: "#c3cad4" }}>Tell us your dates and we reply {REPLY} with a tailor-made proposal. There is nothing to pay now.</Text>
          <Text style={{ marginTop: 10, color: "#e8ebef" }}>{[site.phone, WHATSAPP_NUMBER && `WhatsApp wa.me/${WHATSAPP_NUMBER}`, site.email].filter(Boolean).join(" · ")}</Text>
          <Text style={{ marginTop: 2, color: "#e8ebef" }}>{SITE_URL}/tours/{it.slug}</Text>
          {site.licenceNumber ? <Text style={{ marginTop: 10, fontSize: 8, color: "#c3cad4" }}>TALA licence {site.licenceNumber}</Text> : null}
        </View>
      </Page>
    </Document>
  );

  const buf = await renderToBuffer(doc);
  return new Response(new Uint8Array(buf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="safara-${it.slug}-${tier}.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
