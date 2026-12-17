// Camps and lodges, from the existing Safara site (src/content/data/lodges.json), plus the optional page details
// in lodge-details.ts. Images that start with /images/ come from public/images.
import fs from "node:fs";
import path from "node:path";
import data from "./data/lodges.json";
import { img, publish } from "./site";
import { lodgeExtras, type LodgeExtras } from "./destination-extras";
import { heroLines, lodgeDetails, type LodgeDetails } from "./lodge-details";

export type Lodge = LodgeExtras & LodgeDetails & {
  // imageAlt: set it when the photo shows the area, not the lodge itself
  slug: string; name: string; area: string; country: string; image: string; imageAlt?: string; summary: string;
  body: string[]; park?: string; activities?: string[]; amenities?: string[];
};

export const lodges: Lodge[] = Object.values(data as Record<string, Lodge>)
  .filter((l) => publish.countries.includes(l.country))
  .map((l) => {
    const [heroScript, heroSerif] = heroLines[l.slug] ?? [];
    return { ...l, heroScript, heroSerif, ...lodgeExtras[l.slug], ...lodgeDetails[l.slug] };
  });
export const isHeldLodge = (slug: string) => slug in data && !lodges.some((l) => l.slug === slug);
export const getLodge = (slug: string) => lodges.find((l) => l.slug === slug);
const FALLBACK = "1779218449605-792bf0bef5e0";
// Local photos are used when the file exists in public/, otherwise a stock photo is shown.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const lodgeImg = (src: string, w?: number) => {
  if (!src.startsWith("/")) return img(src);
  return fs.existsSync(path.join(process.cwd(), "public", src)) ? src : img(FALLBACK);
};

// Every photo of a lodge, in order: its main image (unless it is a local file that is missing, which would show a
// stock fallback), then the gallery, then the extra photos. No duplicates; alt falls back to "{name}, photo N".
export const lodgePhotos = (l: Lodge) => {
  const main = !l.image.startsWith("/") || fs.existsSync(path.join(process.cwd(), "public", l.image)) ? [{ image: l.image, alt: l.imageAlt ?? "" }] : [];
  const unique = [...new Map([...main, ...(l.gallery ?? []), ...(l.allPhotos ?? [])].map((p) => [p.image, p])).values()];
  const list = unique.length ? unique : [{ image: l.image, alt: "" }];
  return list.map((p, i) => ({ image: lodgeImg(p.image), alt: p.alt || `${l.name}, photo ${i + 1}` }));
};
