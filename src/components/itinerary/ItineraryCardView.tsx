import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ItineraryCard } from "@/content/itineraries";
import { COMFORT_PARAM, TIER_LABEL, type Tier } from "@/content/itinerary-core";

// The one trip card used everywhere: /tours, the trip carousels and grids (home, destination, country,
// travel-style and journal pages), the lodge pages, articles and "Similar journeys" on a trip page.
// No data imports, so client components can use it. Styles live in globals.css (.trip-card).
// data-motion-skip: the site motion (Motion.tsx) moves a card as one piece, never the parts inside it.
//   photo   4:3, the number of days on a dark scrim; "Private" top right when the trip has its own vehicle and guide
//   body    star rating (real reviews only), title (without its "7-Day" prefix), the stops in order between small gold dots,
//           then each comfort level the trip has: "Mid-range from $1,700 · Luxury on request"
//   footer  a ticket stub: best months on the left, price from on the right
// comfort: a comfort level picked on the page (a /tours filter, the Mid-range or Luxury page). The card then leads with
//   that level, shows its price only (never the other level's), and opens the trip with that level selected.
const usd = (n: number) => "$" + n.toLocaleString("en-US");

// arrival and departure cities, and towns slept in on the way (Karatu for the crater, Moshi for Kilimanjaro):
// the stops start at the first park
const GATEWAYS = new Set(["Arusha", "Nairobi", "Kigali", "Entebbe", "Karatu", "Moshi", "Dar es Salaam"]);

// "7-Day Northern Circuit Classic" -> "Northern Circuit Classic"; "Kilimanjaro: Machame Route, 7 Days" -> "Kilimanjaro: Machame Route"
export const displayTitle = (t: string) => t.replace(/^\d+-Day\s+/i, "").replace(/,\s*\d+\s+Days?$/i, "").trim();

// Star row: five stars (rounded to the nearest half), the score and the number of reviews.
// Only for trips with real guest reviews (content/trip-ratings.ts); the card shows nothing otherwise.
const STAR = "M12 2.6l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.4l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z";
function Star({ fill }: { fill: 0 | 0.5 | 1 }) {
  // 1.6px outline at 15px = 2.56 units in the 24-unit box
  const outline = <svg viewBox="0 0 24 24" aria-hidden className="trip-card__star"><path d={STAR} fill="none" stroke="currentColor" strokeWidth="2.56" strokeLinejoin="round" /></svg>;
  const solid = <svg viewBox="0 0 24 24" aria-hidden className="trip-card__star"><path d={STAR} fill="currentColor" stroke="currentColor" strokeWidth="2.56" strokeLinejoin="round" /></svg>;
  if (fill === 1) return solid;
  if (fill === 0) return outline;
  return <span className="trip-card__half">{outline}<span className="trip-card__half-fill">{solid}</span></span>;
}
function Rating({ rating, count }: { rating: number; count: number }) {
  const r = Math.round(rating * 2) / 2;
  return (
    <span className="trip-card__rating">
      <span role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`} className="trip-card__stars">
        {[1, 2, 3, 4, 5].map((i) => <Star key={i} fill={r >= i ? 1 : r >= i - 0.5 ? 0.5 : 0} />)}
      </span>
      <span className="trip-card__score">{rating.toFixed(1)}</span>
      <span className="trip-card__count">· {count} {count === 1 ? "review" : "reviews"}</span>
    </span>
  );
}

export default function ItineraryCardView({
  c,
  sizes = "(min-width:1024px) 340px, (min-width:640px) 46vw, 90vw",
  comfort,
}: {
  c: ItineraryCard;
  sizes?: string;
  comfort?: Tier;
}) {
  const id = useId();
  const title = displayTitle(c.title);
  const stops = c.route.filter((r, i, a) => a.indexOf(r) === i && !GATEWAYS.has(r));
  const lead = comfort ? c.levels.find((l) => l.tier === comfort) : undefined;
  const levels = lead ? [lead, ...c.levels.filter((l) => l !== lead)] : c.levels;
  // the footer price: the chosen level's own price, else the lowest
  const price = lead ? lead.price : c.from;
  const href = `/tours/${c.slug}${lead && COMFORT_PARAM[lead.tier] ? `?comfort=${COMFORT_PARAM[lead.tier]}` : ""}`;
  return (
    <Link href={href} aria-labelledby={`${id}-t`} aria-describedby={`${stops.length ? `${id}-s ` : ""}${levels.length ? `${id}-l ` : ""}${id}-f`} className="trip-card" data-motion-skip>
      <span className="trip-card__photo">
        <Image src={c.image} alt="" fill sizes={sizes} quality={85} className="trip-card__img" style={c.imagePosition ? { objectPosition: c.imagePosition } : undefined} />
        <span aria-hidden className="trip-card__scrim" />
        <span className="trip-card__days">
          <span className="trip-card__num">{c.days}</span>
          <span className="trip-card__unit">{c.days === 1 ? "Day" : "Days"}</span>
        </span>
        {c.private && <span className="trip-card__tag">Private</span>}
        {/* appears on hover (and keyboard focus); decorative, the link already names the trip */}
        <span aria-hidden className="trip-card__view">View</span>
      </span>

      <span className="trip-card__body">
        {c.rating !== undefined && (c.reviewCount ?? 0) > 0 && <Rating rating={c.rating} count={c.reviewCount!} />}
        <span id={`${id}-t`} className="trip-card__title">{title}</span>
        {stops.length > 0 && (
          <span id={`${id}-s`} className="trip-card__stops">
            <span className="trip-card__list">
              {stops.map((s, i) => (
                <span key={s} className="trip-card__stop">
                  <span aria-hidden className="trip-card__dot" />
                  {s}
                  {i < stops.length - 1 && <span className="sr-only">,</span>}
                </span>
              ))}
            </span>
          </span>
        )}
        {levels.length > 0 && (
          <span id={`${id}-l`} className="trip-card__levels">
            {levels.map((l, i) => (
              <span key={l.tier} className="trip-card__level">
                {i > 0 && <span aria-hidden className="trip-card__sep"> · </span>}
                {i > 0 && <span className="sr-only">, </span>}
                {TIER_LABEL[l.tier]} {l.price !== null ? <>from {usd(l.price)}</> : "on request"}
              </span>
            ))}
          </span>
        )}
      </span>

      <span id={`${id}-f`} className="trip-card__foot">
        {c.bestMonths ? (
          <span className="trip-card__col">
            <span className="trip-card__label">Best time</span>
            <span className="trip-card__months">{c.bestMonths}</span>
          </span>
        ) : <span />}
        <span className="trip-card__col trip-card__col--end">
          {price !== null ? (
            <>
              <span className="trip-card__label">{lead ? `${TIER_LABEL[lead.tier]} from` : "From"}</span>
              <span className="trip-card__price">{usd(price)}<span className="trip-card__pp"> pp</span></span>
            </>
          ) : (
            <span className="trip-card__months">Price on request</span>
          )}
        </span>
      </span>
    </Link>
  );
}
