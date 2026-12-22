import type { MetadataRoute } from "next";
import { posts, CATEGORIES, categorySlug } from "@/content/journal";
import { destinations } from "@/content/destinations";
import { lodges } from "@/content/lodges";
import { itineraries } from "@/content/itineraries";
import { travelStyles } from "@/content/styles";
import { livePages } from "@/content/experiences";
import { publish } from "@/content/site";
import { abs } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const latest = new Date(Math.max(...posts.map((p) => +new Date(p.updatedAt))));
  const page = (path: string, priority = 0.6, lastModified?: Date): MetadataRoute.Sitemap[number] => ({ url: abs(path), lastModified, priority });

  return [
    page("/", 1),
    ...(publish.habibi ? [page("/habibi-in-serengeti", 0.8)] : []),
    ...(publish.team ? [page("/team", 0.5)] : []),
    ...["/tours", "/destinations", "/lodges", "/travel-styles", "/about", "/contact", "/faqs"].map((p) => page(p, 0.8)),
    page("/journal", 0.9, latest),
    ...CATEGORIES.filter((c) => posts.some((p) => p.category === c)).map((c) => {
      const inCat = posts.filter((p) => p.category === c);
      return page(`/journal/topic/${categorySlug(c)}`, 0.6, new Date(Math.max(...inCat.map((p) => +new Date(p.updatedAt)))));
    }),
    ...posts.map((p) => page(`/journal/${p.slug}`, 0.8, new Date(p.updatedAt))),
    ...itineraries.map((t) => page(`/tours/${t.slug}`, 0.7)),
    ...destinations.map((d) => page(`/destinations/${d.slug}`, 0.7)),
    ...[...new Set(lodges.map((l) => l.country))].map((c) => page(`/lodges/country/${c.toLowerCase()}`, 0.6)),
    ...lodges.map((l) => page(`/lodges/${l.slug}`, 0.5)),
    ...travelStyles.map((s) => page(`/travel-styles/${s.slug}`, 0.6)),
    // experience pages: live ones only (drafts stay out until ready, see src/content/experiences.ts)
    page("/experiences", 0.7),
    ...livePages.map((p) => page(`/experiences/${p.slug}`, 0.6)),
    ...["/privacy", "/terms"].map((p) => page(p, 0.2)),
  ];
}
