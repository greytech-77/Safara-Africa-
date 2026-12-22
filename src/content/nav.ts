// Header data, built on the server (layout.tsx) and passed to the client Header as one small object,
// so the full places/tours JSON stays out of the browser bundle.
// Menu order: Safaris, Destinations, then MENU_LINKS (see Header.tsx).
import { destinations, getDestination } from "./destinations";
import { itineraries, fromPrice, usd } from "./itineraries";
import { travelStyles } from "./styles";
import { SAFARI_MENU, type SafariMenu } from "./safari-menu";
import { lodges } from "./lodges";
import { articles } from "./journal";
import { img, publish } from "./site";

export type NavLink = { label: string; href: string };
export type NavTile = NavLink & { image: string; note?: string; short?: string }; // short: the one-word label in the desktop dropdowns

const COUNTRY_NOTE: Record<string, string> = {
  tanzania: "Serengeti, Kilimanjaro and Zanzibar",
  kenya: "Maasai Mara, Amboseli and Samburu",
  uganda: "Gorillas in Bwindi, chimpanzees in Kibale",
  rwanda: "Volcanoes gorillas, Nyungwe and Akagera",
};
export type SearchItem = { label: string; href: string; kind: string; meta?: string };
export type NavData = { places: NavTile[]; styles: SafariMenu; search: SearchItem[] };


export const navData: NavData = {
  // Destinations dropdown: the countries, or the best-known parks when there is only one country
  places: (publish.countries.length > 1 ? publish.countries.map((c) => c.toLowerCase()) : ["serengeti", "ngorongoro", "tarangire", "kilimanjaro", "zanzibar", "nyerere"]).flatMap((s) => {
    const d = getDestination(s);
    return d ? [{ label: d.name, href: `/destinations/${d.slug}`, image: img(d.image, 600), note: COUNTRY_NOTE[d.slug] ?? d.tagline ?? d.region, short: d.name.replace(" Crater", "") }] : [];
  }),
  // Safaris menu: "All safaris and prices" and three groups (src/content/safari-menu.ts), the same on desktop and mobile
  styles: SAFARI_MENU,
  search: [
    ...itineraries.map((t) => {
      const from = fromPrice(t);
      return { label: t.titleAccent ? `${t.title} ${t.titleAccent}` : t.title, href: `/tours/${t.slug}`, kind: "Journey", meta: `${t.days} ${t.days === 1 ? "day" : "days"} · ${from ? `from ${usd(from)}` : "price on request"}` };
    }),
    ...destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}`, kind: "Destination", meta: d.region || d.country })),
    ...lodges.map((l) => ({ label: l.name, href: `/lodges/${l.slug}`, kind: "Lodge", meta: `${l.area}, ${l.country}` })),
    ...articles.map((a) => ({ label: a.title, href: `/journal/${a.slug}`, kind: "Journal" })),
    ...travelStyles.map((s) => ({ label: s.name, href: `/travel-styles/${s.slug}`, kind: "Travel style" })),
  ],
};
