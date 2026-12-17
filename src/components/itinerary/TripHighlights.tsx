import { Binoculars, Bird, CalendarDays, Car, Compass, Fish, Footprints, Heart, Landmark, Mountain, PawPrint, Plane, Ship, Star, Sunrise, Tent, TreePalm, Trees, Waves, type LucideIcon } from "lucide-react";
import type { Itinerary } from "@/content/itineraries";

// Icon for a highlight, from its wording. The first rule that matches wins, so special cases come before general ones.
const RULES: [RegExp, LucideIcon][] = [
  [/balloon|sunrise/i, Sunrise],
  [/\bfly\b|flight|no long drives/i, Plane],
  [/for two|honeymoon/i, Heart],
  [/whale shark|reef/i, Fish],
  [/\bboat|dhow/i, Ship],
  [/flamingo/i, Bird],
  [/ruins|lanes|city tour/i, Landmark],
  [/mountain air/i, Mountain],
  [/beach|zanzibar|ocean/i, TreePalm],
  [/on foot|walk|village|scramble|gradient/i, Footprints],
  [/elephant|\blion|big cats|rhino|gorilla|chimp|herds|migration|crossing|wildlife|big five|species/i, PawPrint],
  [/\bnights\b|lodge|huts/i, Tent],
  [/climb|acclimatis|crater|volcano|viewpoint|highlands/i, Mountain],
  [/forest|farm|baobab/i, Trees],
  [/lake|river|waterfall|marine/i, Waves],
  [/vehicle|driving|by road/i, Car],
  [/season|\bdays\b/i, CalendarDays],
];
const FALLBACK: LucideIcon[] = [Compass, Binoculars, Star, Heart];

// One icon each, never the same one twice in a trip.
function iconsFor(items: Itinerary["highlights"]): LucideIcon[] {
  const used = new Set<LucideIcon>();
  return items.map((h) => {
    const words = `${h.title} ${h.text}`;
    const icon = RULES.find(([re, i]) => re.test(words) && !used.has(i))?.[1] ?? FALLBACK.find((i) => !used.has(i)) ?? Star;
    used.add(icon);
    return icon;
  });
}

// The best of the trip, side by side in one panel. On phones, and on small laptops where the form takes the width, each is a row with its icon on the left.
export default function TripHighlights({ items }: { items: Itinerary["highlights"] }) {
  if (!items.length) return null;
  const icons = iconsFor(items);
  return (
    // the 1px gaps let the line colour through, so every cell gets a hairline whatever the number of columns
    <ul className={`mt-6 grid gap-px overflow-hidden rounded-[2px] border border-line bg-line ${items.length % 3 === 0 ? "sm:max-lg:grid-cols-3 xl:grid-cols-3" : "sm:max-lg:grid-cols-2 xl:grid-cols-2"}`}>
      {items.map((h, i) => {
        const Icon = icons[i];
        return (
          <li key={h.title} className={`flex items-center gap-4 bg-white p-4 ${items.length % 3 === 0 ? "sm:max-lg:flex-col xl:flex-col sm:max-lg:items-start xl:items-start sm:max-lg:gap-3.5 xl:gap-3.5 sm:max-lg:p-6 xl:p-6" : "sm:max-lg:items-start xl:items-start sm:max-lg:p-6 xl:p-6"}`}>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tint text-gold"><Icon aria-hidden strokeWidth={1.5} className="size-[22px]" /></span>
            <span>
              <span className="block text-pretty font-serif text-[20px] font-medium leading-[1.25] text-ink">{h.title}</span>
              {h.text && <span className="mt-1 block text-[15px] leading-normal text-stone">{h.text}</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
