// Shared data for the eight travel-style pages (src/app/travel-styles/*). Each page has its own layout;
// this file only holds what they share: journeys per style, contact links, themes and the "other ways" list.
import type { CSSProperties } from "react";
import { byPrice, tours, type Tour } from "./tours";
import { getStyle, styleImage, travelStyles } from "./styles";
import { waLink } from "@/lib/whatsapp";

export type StyleSlug =
  | "classic-safari" | "great-migration" | "safari-and-zanzibar" | "honeymoons" | "family-safaris" | "private-luxury"
  | "gorillas-and-primates" | "friends-and-small-groups";

// Per-page accent theme, applied as CSS variables on the page wrapper.
export type Theme = { accent: string; accentSoft: string; surface: string; radius: string; buttonRadius: string; ink?: string; label?: string };
export const themeVars = (t: Theme) =>
  ({
    "--accent": t.accent, "--accent-soft": t.accentSoft, "--surface": t.surface, "--radius": t.radius, "--button-radius": t.buttonRadius,
    "--ink": t.ink ?? "#2B2620", "--label": t.label ?? "#7E5B2C",
  }) as CSSProperties;

const TAG: Partial<Record<StyleSlug, string>> = {
  honeymoons: "Honeymoon Safari", "family-safaris": "Family Safari",
  "great-migration": "Great Migration",
};

// Journeys for a style: the trips picked by hand in styles.ts when there is a list; otherwise tagged tours
// (luxury: tours whose style says luxury; friends and small groups: tours whose "ideal for" list mentions groups).
export function styleTours(slug: StyleSlug): Tour[] {
  const picked = getStyle(slug)?.trips;
  if (picked) return tours.filter((t) => picked.includes(t.slug)).sort(byPrice);
  const tag = TAG[slug];
  const match = (t: Tour) =>
    tag ? t.tags.includes(tag) : slug === "friends-and-small-groups" ? t.idealFor.some((x) => /group/i.test(x)) : /luxury/i.test(t.style);
  return tours
    .filter(match)
    .sort(byPrice);
}

const NAME: Record<StyleSlug, string> = {
  "classic-safari": "a classic wildlife safari", "safari-and-zanzibar": "a safari and Zanzibar trip", "gorillas-and-primates": "a gorilla trek",
  honeymoons: "a honeymoon safari", "family-safaris": "a family safari", "private-luxury": "a private luxury safari",
  "great-migration": "a Great Migration safari", "friends-and-small-groups": "a safari for our group",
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
  "classic-safari": { destination: "Tanzania safari", trip: "Classic wildlife safari" },
  "safari-and-zanzibar": { destination: "Safari & Zanzibar", trip: "Safari and Zanzibar" },
  "gorillas-and-primates": { trip: "Gorillas and primates" },
  "friends-and-small-groups": { destination: "Tanzania safari", trip: "Friends and small groups" },
};

// "Other ways to travel": the other style pages
export const otherStyles = (slug: StyleSlug) =>
  travelStyles.filter((s) => s.slug !== slug).map((s) => ({ href: `/travel-styles/${s.slug}`, name: s.name, short: s.short, image: styleImage(s) }));

// Real reviews only. Each stays null (and its block hidden) until the Safara team adds a real one.
export type Review = { quote: string; name: string; trip: string };
export const STYLE_REVIEWS: Record<StyleSlug, Review | null> = {
  honeymoons: null, "family-safaris": null, "private-luxury": null, "great-migration": null,
  "classic-safari": null, "safari-and-zanzibar": null, "gorillas-and-primates": null, "friends-and-small-groups": null,
};

// Page title and description, unchanged from the previous travel-style pages
export const styleMetadata = (slug: StyleSlug) => {
  const s = travelStyles.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.short, alternates: { canonical: `/travel-styles/${slug}` } } : {};
};
