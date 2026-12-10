// Header data, built on the server (layout.tsx) and passed to the client Header as one small object,
// so the full places/tours JSON stays out of the browser bundle.
// Menu order: Destinations, Safaris, Accommodations, Kilimanjaro, Zanzibar, Meet the team (see Header.tsx).
import { destinations, getDestination } from "./destinations";
import { tours, usd } from "./tours";
import { travelStyles } from "./styles";
import { lodges } from "./lodges";
import { articles } from "./journal";
import { img } from "./site";

export type NavLink = { label: string; href: string };
export type NavTile = NavLink & { image: string };
export type SearchItem = { label: string; href: string; kind: string; meta?: string };
export type NavData = { countries: NavTile[]; styles: NavTile[]; search: SearchItem[] };


export const navData: NavData = {
  // Destinations dropdown: the four country pages
  countries: ["tanzania", "kenya", "uganda", "rwanda"].map((s) => {
    const d = getDestination(s);
    return { label: d.name, href: `/destinations/${d.slug}`, image: img(d.image, 600) };
  }),
  // Safaris dropdown: the travel styles
  styles: travelStyles.map((s) => ({ label: s.name, href: `/travel-styles/${s.slug}`, image: img(s.image, 600) })),
  search: [
    ...tours.map((t) => ({ label: t.title, href: `/tours/${t.slug}`, kind: "Journey", meta: `${t.days} days · from ${usd(t.price)}` })),
    ...destinations.map((d) => ({ label: d.name, href: `/destinations/${d.slug}`, kind: "Destination", meta: d.country })),
    ...lodges.map((l) => ({ label: l.name, href: `/lodges/${l.slug}`, kind: "Lodge", meta: `${l.area}, ${l.country}` })),
    ...articles.map((a) => ({ label: a.title, href: `/journal/${a.slug}`, kind: "Journal" })),
    ...travelStyles.map((s) => ({ label: s.name, href: `/travel-styles/${s.slug}`, kind: "Travel style" })),
  ],
};
