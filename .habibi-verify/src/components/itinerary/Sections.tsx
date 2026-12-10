// Static (server-rendered) sections of an itinerary page.
import Link from "next/link";
import type { Itinerary, ItineraryCard, Tier } from "@/content/itineraries";
import { GROUP_SIZES, TIER_LABEL, TIER_NOTE, usd } from "@/content/itineraries";
import type { Post } from "@/content/journal";
import { site } from "@/content/site";
import ItineraryCardView from "./ItineraryCardView";

const h2 = "font-serif text-[32px] font-medium leading-tight text-ink md:text-[38px]";

export function ItineraryHero({ it }: { it: Itinerary }) {
  return (
    <header className="mx-auto w-[90%] max-w-[1280px] pb-6 pt-8">
      <nav aria-label="Breadcrumb" className="mb-5 text-[13px] text-[#6b665e]">
        <ol className="flex flex-wrap gap-1.5">
          <li><Link href="/" className="hover:text-ink">Home</Link> ›</li>
          <li><Link href="/tours" className="hover:text-ink">Itineraries</Link> ›</li>
          <li><Link href={`/tours?category=${encodeURIComponent(it.category)}`} className="hover:text-ink">{it.category}</Link></li>
        </ol>
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0 flex-[1_1_640px]">
          <h1 className="m-0 font-serif text-[38px] font-medium leading-[1.05] text-ink md:text-[50px] lg:text-[60px] lg:leading-[1.04]">
            {it.title}{it.titleAccent && <> <em className="not-italic">{it.titleAccent}</em></>}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href="#pdf" className="flex min-h-[48px] items-center gap-2 rounded-[6px] border border-line-strong px-[18px] text-[13px] text-ink transition-colors hover:border-ink">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>
            Download PDF
          </a>
          <a href="#book" className="flex min-h-[48px] items-center rounded-[6px] bg-[#5C3F26] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#6E4D2F]">Request this trip</a>
        </div>
      </div>
    </header>
  );
}

export function FactsStrip({ it }: { it: Itinerary }) {
  const route = it.route.map((r) => r.place).filter((p, i, a) => a.indexOf(p) === i).join(" · ");
  return (
    <div className="mx-auto mt-5 flex w-[90%] max-w-[1280px] flex-wrap gap-x-8 gap-y-2.5 border-b border-[#e6dfd3] pb-5 text-[13px] text-[#4a4f57]">
      <span><strong className="text-ink">{it.days} {it.days === 1 ? "day" : "days"}</strong>{it.nights ? ` · ${it.nights} ${it.nights === 1 ? "night" : "nights"}` : ""}</span>
      {route && <span><strong className="text-ink">Route:</strong> {route}</span>}
      <span><strong className="text-ink">Best:</strong> {it.bestMonths}</span>
      <span><strong className="text-ink">Private</strong> · daily departures</span>
      <span><strong className="text-ink">Rated</strong> [RATING] ([N] reviews)</span>
    </div>
  );
}

export function Highlights({ it }: { it: Itinerary }) {
  return (
    <section id="overview" aria-labelledby="overview-title" className="scroll-mt-44">
      <h2 id="overview-title" className={`${h2} mb-4`}>About this journey</h2>
      <p className="mb-6 text-[16px] leading-[1.8] text-[#2d333c]">{it.overview}</p>
      {it.highlights.length > 0 && (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-3">
          {it.highlights.map((h) => (
            <li key={h.title} className="flex flex-col gap-1.5 bg-[#F1EADF] p-[18px]">
              <span className="font-serif text-[22px] font-medium leading-tight text-ink">{h.title}</span>
              {h.text && <span className="text-[13px] leading-normal text-[#4a4f57]">{h.text}</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

// Simple drawn map: stops projected from lat/lng, solid lines for road, dashed for flights.
function RouteMap({ route }: { route: Itinerary["route"] }) {
  const pts = route.filter((r) => typeof r.lat === "number" && typeof r.lng === "number") as (Itinerary["route"][number] & { lat: number; lng: number })[];
  if (pts.length < 2) return null;
  const W = 800, H = 300, pad = 46;
  const lats = pts.map((p) => p.lat), lngs = pts.map((p) => p.lng);
  let [minX, maxX, minY, maxY] = [Math.min(...lngs), Math.max(...lngs), Math.min(...lats), Math.max(...lats)];
  if (maxX - minX < 1) { minX -= 0.5; maxX += 0.5; }
  if (maxY - minY < 1) { minY -= 0.5; maxY += 0.5; }
  const s = Math.min((W - pad * 2) / (maxX - minX), (H - pad * 2) / (maxY - minY));
  const ox = (W - (maxX - minX) * s) / 2, oy = (H - (maxY - minY) * s) / 2;
  const xy = (p: { lat: number; lng: number }) => [ox + (p.lng - minX) * s, oy + (maxY - p.lat) * s] as const;
  // place each label above, below, right or left of its pin, avoiding earlier labels and pins
  const boxes: [number, number, number, number][] = pts.map((p) => { const [x, y] = xy(p); return [x - 10, y - 10, x + 10, y + 10]; });
  const seen = new Set<string>();
  const labels = pts.map((p) => {
    const key = `${p.lat},${p.lng}`;
    if (seen.has(key)) return null;
    seen.add(key);
    const [x, y] = xy(p);
    const w = p.place.length * 8.2, h = 16;
    const options: [number, number, "middle" | "start" | "end"][] = [[x, y - 15, "middle"], [x, y + 26, "middle"], [x + 14, y + 5, "start"], [x - 14, y + 5, "end"]];
    const fits = ([lx, ly, a]: (typeof options)[number]) => {
      const x0 = a === "middle" ? lx - w / 2 : a === "start" ? lx : lx - w;
      const b: [number, number, number, number] = [x0, ly - h + 3, x0 + w, ly + 3];
      const inside = b[0] >= 2 && b[2] <= W - 2 && b[1] >= 2 && b[3] <= H - 2;
      return inside && !boxes.some((o) => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) ? b : null;
    };
    for (const o of options) {
      const b = fits(o);
      if (b) { boxes.push(b); return { x: o[0], y: o[1], anchor: o[2], text: p.place }; }
    }
    return { x: options[0][0], y: options[0][1], anchor: options[0][2], text: p.place };
  });
  return (
    <figure className="mt-3">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Route map: ${pts.map((p) => p.place).join(", ")}`} className="h-auto w-full bg-[#efe9dd]">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#e2d9c8" strokeWidth="1" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#grid)" />
        {pts.slice(1).map((p, i) => {
          const [x1, y1] = xy(pts[i]), [x2, y2] = xy(p);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#5C3F26" strokeWidth={2} strokeDasharray={p.flight ? "7 6" : undefined} strokeLinecap="round" />;
        })}
        {pts.map((p, i) => {
          const [x, y] = xy(p);
          return labels[i] ? <circle key={i} cx={x} cy={y} r={9} fill="#8A6532" stroke="#fff" strokeWidth={2} /> : null;
        })}
        {labels.map((l, i) => l && (
          <text key={`t${i}`} x={l.x} y={l.y} textAnchor={l.anchor} fontSize="14" fontFamily="Montserrat, sans-serif" fill="#2B2620" stroke="#efe9dd" strokeWidth={4} paintOrder="stroke">{l.text}</text>
        ))}
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-5 text-[12px] text-[#6b665e]">
        <span className="flex items-center gap-2"><svg width="28" height="4" aria-hidden><line x1="0" y1="2" x2="28" y2="2" stroke="#5C3F26" strokeWidth="2" /></svg>By road</span>
        <span className="flex items-center gap-2"><svg width="28" height="4" aria-hidden><line x1="0" y1="2" x2="28" y2="2" stroke="#5C3F26" strokeWidth="2" strokeDasharray="5 4" /></svg>Flight</span>
        <span>Map not to scale</span>
      </figcaption>
    </figure>
  );
}

export function RouteStrip({ it }: { it: Itinerary }) {
  if (!it.route.length) return null;
  return (
    <section aria-labelledby="route-title">
      <h2 id="route-title" className={`${h2} mb-5`}>Your route</h2>
      <ol className="flex flex-wrap border border-[#e6dfd3]">
        {it.route.map((r, i) => (
          <li key={i} className="flex flex-[1_1_120px] flex-col gap-1 border-b border-r border-[#e6dfd3] px-4 py-[18px]">
            <span className="text-[11px] tracking-[0.14em] text-[#8A6532]">{r.nights ? `${r.nights} ${r.nights === 1 ? "NIGHT" : "NIGHTS"}` : "VISIT"}</span>
            <span className="font-serif text-[21px] font-medium leading-[1.1] text-ink">{r.place}</span>
            {r.transfer && <span className="text-[12px] text-[#6b665e]">{r.transfer}</span>}
          </li>
        ))}
      </ol>
      <RouteMap route={it.route} />
    </section>
  );
}

const cell = (it: Itinerary, tier: Tier, size: number) => {
  if (it.placeholderPrices) return "[PRICE]";
  const r = it.rates.find((x) => x.tier === tier);
  const v = r?.perPerson[size];
  return typeof v === "number" ? usd(v) : "On request";
};

export function PriceTable({ it }: { it: Itinerary }) {
  const rows = it.rates;
  const multi = rows.length > 1;
  return (
    <section id="prices" aria-labelledby="prices-title" className="scroll-mt-44">
      <h2 id="prices-title" className={`${h2} mb-2`}>{rows[0]?.season ?? "2027"} prices per person</h2>
      <p className="mb-4 text-[14px] text-[#4a4f57]">USD per person sharing, private vehicle, park fees included. Prices drop as your group grows.</p>
      <div className="overflow-x-auto border border-[#e6dfd3]" tabIndex={0} role="region" aria-label="Prices per person by group size">
        <table className="w-full min-w-[620px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="bg-ink text-linen">
              <th scope="col" className="px-4 py-3.5 font-semibold">Level</th>
              {GROUP_SIZES.map((g) => <th key={g} scope="col" className="whitespace-nowrap px-4 py-3.5 font-semibold">{g} {g === 1 ? "guest" : "guests"}</th>)}
              <th scope="col" className="whitespace-nowrap px-4 py-3.5 font-semibold">Green season (Apr–May)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.tier} className={multi && r.tier === "luxury" ? "bg-[#F1EADF]" : ""}>
                <th scope="row" className="border-b border-[#e6dfd3] px-4 py-3.5 align-top font-semibold text-ink">
                  {TIER_LABEL[r.tier]}
                  {multi && r.tier === "luxury" && <span className="ml-1.5 bg-[#FAF7F2] px-1.5 py-0.5 text-[11px] text-ink">MOST BOOKED</span>}
                  <br /><span className="text-[12px] font-normal text-[#6b665e]">{TIER_NOTE[r.tier]}</span>
                </th>
                {GROUP_SIZES.map((g) => <td key={g} className="whitespace-nowrap border-b border-[#e6dfd3] px-4 py-3.5 align-top">{cell(it, r.tier, g)}</td>)}
                <td className="whitespace-nowrap border-b border-[#e6dfd3] px-4 py-3.5 align-top">
                  {it.placeholderPrices ? "[PRICE]" : typeof it.greenSeason?.[r.tier] === "number" ? usd(it.greenSeason[r.tier]!) : "On request"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!it.placeholderPrices && <p className="mt-2 text-[12px] text-[#6b665e]">Prices shown for 2 guests sharing; ask us for other group sizes.</p>}
    </section>
  );
}

export function Inclusions({ it }: { it: Itinerary }) {
  return (
    <section id="incl" aria-label="What's included" className="flex scroll-mt-44 flex-wrap gap-8">
      <div className="flex-[1_1_260px]">
        <h2 className="mb-3.5 font-serif text-[28px] font-medium text-ink">Included</h2>
        <ul className="space-y-2.5">
          {it.included.map((x) => (
            <li key={x} className="flex gap-2.5 text-[14px] leading-normal text-[#2d333c]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2f7a4f" strokeWidth="2" aria-hidden className="mt-0.5 shrink-0"><path d="M20 6 9 17l-5-5" /></svg>{x}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex-[1_1_260px]">
        <h2 className="mb-3.5 font-serif text-[28px] font-medium text-ink">Not included</h2>
        <ul className="space-y-2.5">
          {it.excluded.map((x) => (
            <li key={x} className="flex gap-2.5 text-[14px] leading-normal text-[#2d333c]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#a3452f" strokeWidth="2" aria-hidden className="mt-0.5 shrink-0"><path d="M18 6 6 18M6 6l12 12" /></svg>{x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Real reviews only. Until there are some, point to the review sites instead of inventing quotes.
export function Reviews({ it }: { it: Itinerary }) {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-44">
      <h2 id="reviews-title" className={`${h2} mb-4`}>What travellers say</h2>
      {it.reviews?.length ? (
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
          {it.reviews.map((r) => (
            <li key={r.name + r.month} className="border border-[#e6dfd3] p-[22px] text-[14px] leading-[1.7] text-[#4a4f57]">
              <p aria-label={`${r.rating} out of 5`} className="text-[#8A6532]">{"★".repeat(r.rating)}</p>
              <p className="mt-2">“{r.text}”</p>
              <p className="mt-3 text-[13px] font-semibold text-ink">{r.name}, {r.country} · {r.month} · {r.source}</p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border border-[#e6dfd3] p-[22px] text-[14px] leading-[1.7] text-[#4a4f57]">
          Reviews for this itinerary are coming soon. Meanwhile, read what our guests say on{" "}
          <a href={site.social.tripadvisor} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#8A6532] underline underline-offset-4">Tripadvisor</a>.
        </div>
      )}
    </section>
  );
}

export function JournalLinks({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  return (
    <section aria-labelledby="guides-title">
      <h2 id="guides-title" className={`${h2} mb-4`}>Plan with our guides</h2>
      <ul className="divide-y divide-[#e6dfd3] border-y border-[#e6dfd3]">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link href={`/journal/${p.slug}`} className="group flex items-center justify-between gap-4 py-4 text-ink">
              <span>
                <span className="block text-[11px] tracking-[0.14em] text-[#8A6532]">{p.category.toUpperCase()} · {p.readingTime} MIN READ</span>
                <span className="font-serif text-[21px] font-medium leading-tight group-hover:text-[#8A6532]">{p.fullTitle}</span>
              </span>
              <span aria-hidden className="text-[#8A6532]">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SimilarItineraries({ cards }: { cards: ItineraryCard[] }) {
  if (!cards.length) return null;
  return (
    <section aria-labelledby="similar-title" className="bg-[#F1EADF] px-[5%] py-16">
      <div className="mx-auto max-w-[1280px]">
        <h2 id="similar-title" className="mb-7 font-serif text-[34px] font-medium md:text-[40px]">Similar <em className="not-italic">journeys</em></h2>
        <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => <li key={c.slug}><ItineraryCardView c={c} /></li>)}
        </ul>
      </div>
    </section>
  );
}
