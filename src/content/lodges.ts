// Camps and lodges, from the existing Safara site (src/content/data/lodges.json), plus the optional page details
// in lodge-details.ts. Images that start with /images/ come from public/images.
import fs from "node:fs";
import path from "node:path";
import data from "./data/lodges.json";
import { lodgeExtras, type LodgeExtras } from "./destination-extras";
import { lodgeDetails, type LodgeDetails } from "./lodge-details";

export type Lodge = LodgeExtras & LodgeDetails & {
  slug: string; name: string; area: string; country: string; image: string; summary: string;
  body: string[]; park?: string; activities?: string[]; amenities?: string[];
};

export const lodges: Lodge[] = Object.values(data as Record<string, Lodge>).map((l) => ({ ...l, ...lodgeExtras[l.slug], ...lodgeDetails[l.slug] }));
export const getLodge = (slug: string) => lodges.find((l) => l.slug === slug);
const FALLBACK = "1779218449605-792bf0bef5e0";
const unsplash = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
// Local photos are used when the file exists in public/, otherwise a stock photo is shown.
export const lodgeImg = (src: string, w = 1200) => {
  if (!src.startsWith("/")) return unsplash(src, w);
  return fs.existsSync(path.join(process.cwd(), "public", src)) ? src : unsplash(FALLBACK, w);
};
