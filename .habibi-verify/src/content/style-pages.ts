// Shared data for the six travel-style pages (src/app/travel-styles/*). Each page has its own layout;
// this file only holds what they share: journeys per style, contact links, themes and the "other ways" list.
import type { CSSProperties } from "react";
import { tours, usd, type Tour } from "./tours";
import { travelStyles } from "./styles";
import { img } from "./site";
import { waLink } from "@/lib/whatsapp";
import type { CarouselItem } from "@/components/home/Carousel";

export type StyleSlug = "honeymoons" | "family-safaris" | "private-luxury" | "great-migration" | "fly-in-safaris" | "group-safaris";

// Per-page accent theme, applied as CSS variables on the page wrapper.
export type Theme = { accent: string; accentSoft: string; surface: string; radius: string; buttonRadius: string; ink?: string; label?: string };
export const themeVars = (t: Theme) =>
  ({
    "--accent": t.accent, "--accent-soft": t.accentSoft, "--surface": t.surface, "--radius": t.radius, "--button-radius": t.buttonRadius,
    "--ink": t.ink ?? "#2B2620", "--label": t.label ?? "#7E5B2C",
  }) as CSSProperties;

const TAG: Partial<Record<StyleSlug, string>> = {
  honeymoons: "Honeymoon Safari", "family-safaris": "Family Safari", "fly-in-safaris": "Fly-in Safari",
  "great-migration": "Great Migration",
};

// Journeys for a style: tagged tours (luxury: tours whose style says luxury; groups: tours whose "ideal for" list
// mentions groups). Journeys without a price are hidden.
export function styleTours(slug: StyleSlug): Tour[] {
  const tag = TAG[slug];
  const match = (t: Tour) =>
    tag ? t.tags.includes(tag) : slug === "group-safaris" ? t.idealFor.some((x) => /group/i.test(x)) : /luxury/i.test(t.style);
  return tours
    .filter(match)
    .filter((t) => t.price > 0)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || a.price - b.price);
}

export const toCard = (t: Tour): CarouselItem => ({
  href: `/tours/${t.slug}`, image: img(t.image, 900), alt: t.title, label: t.type, title: t.title,
  meta: `${t.days} ${t.days === 1 ? "day" : "days"} · from ${usd(t.price)} per person`, cta: "Discover",
});

const NAME: Record<StyleSlug, string> = {
  honeymoons: "a honeymoon safari", "family-safaris": "a family safari", "private-luxury": "a private luxury safari",
  "great-migration": "a Great Migration safari", "fly-in-safaris": "a fly-in safari", "group-safaris": "a group safari",
};
// The contact form reads ?style= and pre-fills the travel style and destination.
export const contactHref = (slug: StyleSlug) => `/contact?style=${slug}`;
export const styleWhatsApp = (slug: StyleSlug) => waLink(`Hello Safara Africa, I'd like help planning ${NAME[slug]}.`);

// What ?style= pre-fills on /contact (only values the enquiry API accepts)
export const STYLE_PREFILL: Record<StyleSlug, { style?: string; destination?: string; trip: string }> = {
  honeymoons: { style: "Honeymoon", destination: "Safari & Zanzibar", trip: "Honeymoon safari" },
  "family-safaris": { style: "Family", destination: "Tanzania safari", trip: "Family safari" },
  "private-luxury": { style: "Private luxury", trip: "Private luxury safari" },
  "great-migration": { destination: "Tanzania safari", trip: "Great Migration safari" },
  "fly-in-safaris": { trip: "Fly-in safari" },
  "group-safaris": { destination: "Tanzania safari", trip: "Group safari" },
};

// "Other ways to travel": the five other style pages
export const otherStyles = (slug: StyleSlug) =>
  travelStyles.filter((s) => s.slug !== slug).map((s) => ({ href: `/travel-styles/${s.slug}`, name: s.name, short: s.short, image: img(s.image, 700) }));

// Real reviews only. Each stays null (and its block hidden) until the Safara team adds a real one.
export type Review = { quote: string; name: string; trip: string };
export const STYLE_REVIEWS: Record<StyleSlug, Review | null> = {
  honeymoons: null, "family-safaris": null, "private-luxury": null, "great-migration": null, "fly-in-safaris": null, "group-safaris": null,
};

// Page title and description, unchanged from the previous travel-style pages
export const styleMetadata = (slug: StyleSlug) => {
  const s = travelStyles.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.short } : {};
};
