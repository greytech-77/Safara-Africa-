// Itinerary pages (/tours/[slug]): typed model, the 3 fully-built itineraries, and an adapter that turns
// every existing tour (src/content/data/tours.json) into the same model, so all tour pages share one design.
import { tours, type Tour } from "./tours";
import { ratingFor } from "./trip-ratings";
import { TRIP_CARD_IMAGES } from "./trip-card-images";
import { img } from "./site";
import { lodges, lodgeImg } from "./lodges";
import { destinations } from "./destinations";
import { newItineraries } from "./itinerary-data";
import { ACCOMMODATION_LEVELS } from "./accommodation-levels";
import { GROUPS_OF, SAFARI_AND_BEACH, SHARED_GAME_DRIVES } from "./tour-taxonomy";
import { EXPERIENCE_PAGES, experiencesOfTour, livePages } from "./experiences";

export * from "./itinerary-core";
import { TIERS, TIER_LABEL, comfortLevelsOf, fromPrice, tiersOf, type Itinerary, type ItineraryDraft, type Category, type Stay, type Tier, type TourGroup, type ComfortLevel, SAFARI_GROUPS } from "./itinerary-core";

// ---------- places (approximate coordinates, for the route map) ----------
const PLACES: [RegExp, number, number][] = [
  [/kilimanjaro (international )?airport|\bjro\b/i, -3.429, 37.074],
  [/arusha national park/i, -3.25, 36.88],
  [/arusha/i, -3.387, 36.683],
  [/moshi/i, -3.335, 37.34],
  [/tarangire/i, -3.95, 36.0],
  [/manyara/i, -3.5, 35.83],
  [/karatu|highlands/i, -3.34, 35.67],
  [/ndutu|southern serengeti|southern plains/i, -3.0, 34.98],
  [/ngorongoro|crater/i, -3.2, 35.5],
  [/northern serengeti|kogatende|mara river/i, -1.57, 34.88],
  [/western corridor|grumeti/i, -2.05, 34.2],
  [/serengeti|seronera/i, -2.43, 34.82],
  [/natron|lengai/i, -2.6, 35.95],
  [/meru/i, -3.24, 36.75],
  [/kilimanjaro|machame|lemosho|marangu|rongai/i, -3.07, 37.35],
  [/usambara|lushoto/i, -4.78, 38.29],
  [/nyerere|selous|rufiji/i, -7.75, 38.2],
  [/ruaha/i, -7.65, 34.9],
  [/mafia/i, -7.9, 39.67],
  [/pemba/i, -5.13, 39.78],
  [/stone town|zanzibar|nungwi|paje|matemwe|kendwa/i, -6.16, 39.2],
  [/dar es salaam/i, -6.79, 39.21],
  [/nairobi/i, -1.29, 36.82],
  [/maasai mara|masai mara/i, -1.5, 35.15],
  [/amboseli/i, -2.65, 37.26],
  [/samburu/i, 0.6, 37.53],
  [/nakuru/i, -0.37, 36.09],
  [/kigali/i, -1.944, 30.06],
  [/volcanoes|musanze|ruhengeri/i, -1.48, 29.53],
  [/akagera/i, -1.88, 30.7],
  [/nyungwe/i, -2.48, 29.2],
  [/kivu/i, -2.0, 29.2],
  [/bwindi/i, -1.0, 29.7],
  [/bunyonyi/i, -1.28, 29.93],
  [/kibale/i, 0.5, 30.4],
  [/queen elizabeth/i, -0.2, 29.9],
  [/entebbe/i, 0.05, 32.46],
  [/kampala/i, 0.31, 32.58],
];
export const coordsFor = (place: string) => {
  const hit = PLACES.find(([re]) => re.test(place));
  return hit ? { lat: hit[1], lng: hit[2] } : {};
};

// ---------- images for places and camps ----------
const destImage = (place: string) => {
  const d = destinations.find((x) => x.kind !== "country" && (place.toLowerCase().includes(x.name.toLowerCase().replace(/ national park| crater/g, "")) || x.name.toLowerCase().includes(place.toLowerCase())));
  return d ? { src: img(d.image, 1600), alt: d.name } : undefined;
};
const lodgeFor = (name?: string) => (name ? lodges.find((l) => l.name.toLowerCase() === name.toLowerCase()) : undefined);
export const stayFor = (name: string): Stay => {
  const l = lodgeFor(name);
  if (l) return { name: l.name, image: l.imageAlt ? undefined : lodgeImg(l.image, 900), url: `/lodges/${l.slug}` };
  return { name };
};

// Accommodation options for a place at a level. Real places only, never placeholders:
//   1. lodges/camps listed for the area in src/content/accommodation-levels.ts (owner-editable)
//   2. the tour’s own camp for that night
//   3. other real camps the tours already use in the same area at the same level
const areaOf = (place: string) => PLACES.findIndex(([re]) => re.test(place));
const levelOf = (kind: string): Tier => (/luxury/i.test(kind) ? "luxury" : "midrange");
const POOL = new Map<string, { name: string; place: string }[]>(); // key: "<area>|<tier>"
for (const t of tours) for (const st of t.stays) {
  const key = `${areaOf(st.place)}|${levelOf(st.kind)}`;
  const list = POOL.get(key) ?? [];
  if (!list.some((x) => x.name === st.name)) list.push({ name: st.name, place: st.place });
  POOL.set(key, list);
}
function listedStays(tier: Tier, place: string): Stay[] {
  if (tier === "exclusive") return [];
  const raw = ACCOMMODATION_LEVELS.find((r) => r.area.test(place))?.[tier];
  const entries = raw ? (Array.isArray(raw) ? raw : [raw]) : [];
  return entries.flatMap((e): Stay[] => {
    const l = e.lodge ? lodges.find((x) => x.slug === e.lodge) : undefined;
    if (l) return [{ name: l.name, image: l.imageAlt ? undefined : lodgeImg(l.image, 900), url: `/lodges/${l.slug}` }];
    if (e.name) return [{ name: e.name, image: e.image, url: e.url }];
    return [];
  });
}
// Up to two real options; fewer (or none) when that is all we know. A day without one says "chosen with you".
export function realOptions(tier: Tier, place: string, own?: Stay): Stay[] {
  const out: Stay[] = [];
  const add = (x?: Stay) => { if (x && out.length < 2 && !out.some((y) => y.name === x.name)) out.push(x); };
  listedStays(tier, place).forEach(add);
  add(own);
  if (areaOf(place) >= 0) (POOL.get(`${areaOf(place)}|${tier}`) ?? []).forEach((x) => add(stayFor(x.name)));
  return out;
}

// ---------- adapter: existing tours -> Itinerary ----------
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// "Jun-Oct, Dec-Feb" -> [6,7,8,9,10,12,1,2]
export function parseSeason(s?: string | null): number[] {
  if (!s) return [];
  const out = new Set<number>();
  for (const part of s.split(",")) {
    const [a, b] = part.trim().split(/[--]/).map((x) => MONTHS.indexOf(x.trim().slice(0, 3)) + 1);
    if (!a) continue;
    if (!b) { out.add(a); continue; }
    for (let m = a; ; m = (m % 12) + 1) { out.add(m); if (m === b) break; }
  }
  return [...out];
}
const longMonths = (s?: string | null) =>
  s ? s.replace(/Jan/g, "January").replace(/Feb/g, "February").replace(/Mar(?!ch)/g, "March").replace(/Apr/g, "April").replace(/Jun/g, "June").replace(/Jul/g, "July").replace(/Aug/g, "August").replace(/Sep/g, "September").replace(/Oct/g, "October").replace(/Nov/g, "November").replace(/Dec/g, "December").replace(/-/g, "–") : "Year-round";

const CATEGORY: Record<string, Category> = { Safari: "Safari", "Safari & beach": "Safari & Beach", Trek: "Trekking", Beach: "Beach", "Day trip": "Day trip" };
const tierOf = (style: string): Tier => (/luxury/i.test(style) ? "luxury" : "midrange");
const INSURANCE = "Mandatory inbound travel insurance (Tanzania government policy)";

// Themes two trips can share, from their names: gorilla trips go with gorilla trips, Zanzibar with Zanzibar.
const THEMES = [/gorilla/, /migration/, /zanzibar/, /fly-in/, /luxury/, /kilimanjaro/];
const sharedThemes = (a: Tour, b: Tour) => THEMES.filter((re) => re.test(a.slug) && re.test(b.slug)).length;

function fromTour(t: Tour): ItineraryDraft {
  const tier = tierOf(t.style);
  const other: Tier = tier === "luxury" ? "midrange" : "luxury";
  // camps on a mountain or at a trailhead have no luxury version
  // and a luxury trip has no mid-range version: the other trips are that
  const oneLevel = t.type === "Trek" || tier === "luxury";
  const category: Category = t.type === "Trek" && /kilimanjaro/i.test(t.slug) ? "Kilimanjaro" : CATEGORY[t.type] ?? "Safari";
  const placeOfStay = (name?: string) => t.stays.find((s) => s.name === name)?.place;

  // merge consecutive nights in the same place into route stops
  const route: ItineraryDraft["route"] = [];
  for (const s of t.stays) {
    const last = route[route.length - 1];
    if (last && last.place === s.place) last.nights += s.nights;
    else route.push({ place: s.place, nights: s.nights, transfer: "", ...coordsFor(s.place) });
  }

  const images = [
    { src: img(t.image, 1800), alt: t.title },
    ...t.route.map(destImage).filter((x): x is { src: string; alt: string } => !!x),
    ...t.stays.map((s) => lodgeFor(s.name)).filter((l) => !!l).map((l) => ({ src: lodgeImg(l!.image, 1400), alt: l!.imageAlt ?? l!.name })),
  ].filter((x, i, a) => a.findIndex((y) => y.src === x.src) === i);

  const isTz = t.country === "Tanzania";
  return {
    slug: t.slug,
    title: t.title,
    seoTitle: t.title,
    metaDescription: t.summary.length > 155 ? t.summary.slice(0, 152).replace(/\s+\S*$/, "") + "…" : t.summary,
    category,
    country: t.country,
    days: t.days,
    nights: t.nights,
    bestMonths: longMonths(t.season),
    months: parseSeason(t.season),
    departures: "Private · daily departures",
    heroImages: images,
    overview: t.summary,
    highlights: t.highlights.map((h) => ({ title: h, text: "" })), // `why` is a separate list, not a text per highlight
    route,
    dayPlan: t.itinerary.map((d) => {
      const place = placeOfStay(d.stay) ?? d.title.split("→").pop()!.trim();
      return {
        label: `Day ${d.day}`,
        title: d.title,
        location: place,
        meals: [],
        transfer: d.meta,
        text: [d.lead, d.body].filter(Boolean).join(" "),
        lead: d.lead ?? undefined,
        tip: d.tip ?? undefined,
        extra: d.addon ?? undefined,
        bullets: d.activities,
        stays: d.stay
          ? // on a trek each night is at a fixed camp on the route, so there is no second option
            { [tier]: t.type === "Trek" ? [stayFor(d.stay)] : realOptions(tier, place, stayFor(d.stay)), ...(oneLevel ? {} : { [other]: realOptions(other, place) }) }
          : {},
      };
    }),
    // the tour’s own level has its real price; the other level is priced on request
    rates: ([{ season: "2026/27", tier, perPerson: t.price > 0 ? { 2: t.price } : {} }, ...(oneLevel ? [] : [{ season: "2026/27", tier: other, perPerson: {} }])] as ItineraryDraft["rates"]).sort((a, b) => TIERS.indexOf(a.tier) - TIERS.indexOf(b.tier)),
    included: t.includes,
    excluded: isTz && !t.excludes.some((x) => /inbound/i.test(x)) ? [...t.excludes, INSURANCE] : t.excludes,
    faqs: [
      { q: "Is this itinerary private?", a: t.includes.some((x) => /shared game drives/i.test(x)) ? "Your trip runs on your own dates. Game drives are shared with other guests at each camp; ask us for a private vehicle if you prefer one." : "Yes. You have your own vehicle and guide, and we can change any day, camp or the order of the stops to suit you." },
      { q: "When is the best time for this trip?", a: t.bestTime ?? `The best months are ${longMonths(t.season)}. Ask us about other dates.` },
      ...(isTz ? [{ q: "Do I need travel insurance?", a: "Since 1 October 2026 every foreign visitor to mainland Tanzania must buy the government’s inbound travel insurance policy. We also recommend full travel insurance of your own." }] : []),
      { q: "Can you cater for dietary needs?", a: "Yes. Tell us when you enquire and we will let every lodge and camp know in advance." },
    ],
    // the closest trips: same kind of trip and theme first, then the same country, then the nearest length
    relatedSlugs: tours
      .filter((x) => x.slug !== t.slug)
      .map((x) => ({ slug: x.slug, score: (x.type === t.type ? 4 : 0) + (x.country === t.country ? 2 : 0) + 3 * sharedThemes(x, t) - Math.abs(x.days - t.days) / 4 }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map((x) => x.slug),
  };
}

// The three brief itineraries: Mid-range and Luxury only, with real accommodation matched by each day’s location.
const withRealStays = (it: ItineraryDraft): ItineraryDraft => ({
  ...it,
  dayPlan: it.dayPlan.map((d) => ({
    ...d,
    stays: Object.keys(d.stays).length
      ? { midrange: realOptions("midrange", d.location), luxury: realOptions("luxury", d.location) }
      : {},
  })),
});

// Adds how the tour is grouped: its tour groups and whether it is a safari and beach trip (tour-taxonomy.ts), whether it is private, the comfort
// levels it really has. A level with neither lodges nor a price is dropped, with its empty rate and day options,
// so no page offers a level the tour does not have.
function classify(d: ItineraryDraft): Itinerary {
  const groups = GROUPS_OF[d.slug];
  if (!groups?.length) throw new Error(`Tour "${d.slug}" has no tour group: add it to src/content/tour-taxonomy.ts`);
  // live experience pages: the optional extras of this tour, and the days whose "Optional extra" note opens one
  const links = livePages.flatMap((p) => p.tours.filter((l) => l.slug === d.slug).map((l) => ({ ...l, label: p.name, href: `/experiences/${p.slug}` })));
  const comfortLevels = comfortLevelsOf(d);
  const has = new Set(comfortLevels.map((l) => l.tier));
  return {
    ...d,
    rates: d.rates.filter((r) => has.has(r.tier)),
    dayPlan: d.dayPlan.map((day) => {
      const link = day.extra ? links.find((l) => l.days?.includes(day.label)) : undefined;
      return { ...day, stays: Object.fromEntries(Object.entries(day.stays).filter(([t]) => has.has(t as Tier))), ...(link ? { extraLink: { label: link.label, href: link.href } } : {}) };
    }),
    groups,
    safari: groups.some((e) => SAFARI_GROUPS.includes(e)),
    safariBeach: SAFARI_AND_BEACH.has(d.slug),
    private: !SHARED_GAME_DRIVES.has(d.slug),
    comfortLevels,
    extras: links.filter((l) => l.how === "optional").map(({ label, href }) => ({ label, href })),
  };
}

export const itineraries: Itinerary[] = [...newItineraries.map(withRealStays), ...tours.map(fromTour)].map(classify);

// Every tour and day an experience names must exist, and each day must have an optional extra to link (draft pages too)
for (const p of EXPERIENCE_PAGES) for (const l of p.tours) {
  const it = itineraries.find((i) => i.slug === l.slug);
  if (!it) throw new Error(`Experience "${p.slug}" names tour "${l.slug}", which does not exist (src/content/experiences.ts)`);
  for (const day of l.days ?? []) if (!it.dayPlan.some((x) => x.label === day && x.extra)) throw new Error(`Experience "${p.slug}": tour "${l.slug}" has no optional extra on "${day}"`);
}
export const getItinerary = (slug: string) => itineraries.find((i) => i.slug === slug);

// The best season as one short range for the trip card ("Jun – Oct"): the longest run of good months
// (so "Jun-Oct, Dec-Feb" shows Jun – Oct), "Year-round" when every month is good, "" when unknown.
const SHORT_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function shortSeason(months: number[]): string {
  const set = new Set(months.filter((m) => m >= 1 && m <= 12));
  if (!set.size) return "";
  if (set.size === 12) return "Year-round";
  const next = (m: number, k = 1) => ((m - 1 + k) % 12) + 1;
  let start = 0, len = 0;
  for (const m of set) {
    if (set.has(next(m, 11))) continue; // the month before is good too, so no run starts here
    let n = 1;
    while (set.has(next(m, n))) n++;
    if (n > len) [start, len] = [m, n];
  }
  const a = SHORT_MONTHS[start - 1], b = SHORT_MONTHS[next(start, len - 1) - 1];
  return len === 1 ? a : `${a} – ${b}`;
}

// Card data for /tours, the trip carousels and "Similar journeys".
//   bestMonths  short best-season range for the card footer ("" hides it)
//   rating, reviewCount  from real guest reviews only (trip-ratings.ts); absent = no star row
//   groups, safari, safariBeach, levels  for the /tours buttons; experiences  the experiences it has (experiences.ts), for the Experience filter; levels also give the card its "Mid-range from $1,700 · Luxury on request" line
//   private     own vehicle and guide: the card shows "Private"
export type ItineraryCard = { slug: string; title: string; days: number; category: Category; country: string; image: string; from: number | null; months: number[]; route: string[]; style: string; flyIn?: boolean; bestMonths: string; groups: TourGroup[]; experiences: string[]; safari: boolean; safariBeach: boolean; levels: Pick<ComfortLevel, "tier" | "price">[]; private: boolean; rating?: number; reviewCount?: number; imagePosition?: string };
export const toItineraryCard = (it: Itinerary): ItineraryCard => ({
  slug: it.slug, title: it.titleAccent ? `${it.title} ${it.titleAccent}` : it.title, days: it.days, category: it.category, country: it.country,
  image: TRIP_CARD_IMAGES[it.slug]?.src ?? it.heroImages[0]?.src ?? "", imagePosition: TRIP_CARD_IMAGES[it.slug]?.position, from: fromPrice(it), months: it.months, route: it.route.map((r) => r.place),
  // the tour’s own style label (Private luxury, Luxury, Mid-range, Affordable); new itineraries show their levels
  style: tours.find((t) => t.slug === it.slug)?.style ?? tiersOf(it).map((t) => TIER_LABEL[t]).join(" · "),
  // trips that link the parks by light aircraft (they were on the old fly-in safaris page) carry a "Fly-in option" tag
  flyIn: !!tours.find((t) => t.slug === it.slug)?.tags.includes("Fly-in Safari"),
  bestMonths: shortSeason(it.months),
  groups: it.groups,
  experiences: [...experiencesOfTour(it), ...(["family", "friends"] as const).filter((g) => it.groups.includes(g))],
  safari: it.safari,
  safariBeach: it.safariBeach,
  levels: it.comfortLevels.map(({ tier, price }) => ({ tier, price })),
  private: it.private,
  ...ratingFor(it.slug),
});
