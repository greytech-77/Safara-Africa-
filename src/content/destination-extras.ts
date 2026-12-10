// Extra, optional content for the destination page template (src/app/destinations/[slug]/page.tsx).
// Each field is optional: a page without it hides that block or uses a simpler fallback.
// Keyed by destination slug and merged over src/content/data/places.json in src/content/destinations.ts.
import { img } from "./site";

export type Highlight = { title: string; line?: string; image: string; imageAlt: string };
// One entry per month, January first. (Named monthGuide because places.json already uses `months` for the Best/Good/Mixed ratings.)
export type MonthGuide = { month: string; season: string; where: string; text: string; image: string; imageAlt: string };

export type DestinationExtras = {
  overviewHeading?: string;
  overviewHeadingItalic?: string;
  nameWithArticle?: string; // "the Serengeti"
  highlights?: Highlight[];
  monthGuide?: MonthGuide[]; // 12 items
  monthIntro?: string; // line beside the "When to go" heading
  lodgeNote?: string; // line under the lodge showcase
  ctaLine?: string;
};

// Serengeti season photos
const CALVING = { image: img("1518459384564-ecfd8e80721f", 1200), imageAlt: "Wildebeest herds grazing on the short-grass plains" };
const RAINS = { image: img("1664793484534-497c51a08efb", 1200), imageAlt: "Zebras on green plains in the rainy season" };
const WEST = { image: img("1580145575237-75fec2a0320b", 1200), imageAlt: "Safari vehicles among the wildebeest herds" };
const MARA = { image: img("1564101160531-4838e8a5f4e7", 1200), imageAlt: "Wildebeest crossing a river in the northern Serengeti" };
const RETURN = { image: img("1787250230779-562abca4ddf5", 1200), imageAlt: "A lone acacia on the Serengeti plains" };

export const destinationExtras: Record<string, DestinationExtras> = {
  serengeti: {
    overviewHeading: "Endless plains,",
    overviewHeadingItalic: "and the greatest show on earth",
    nameWithArticle: "the Serengeti",
    highlights: [
      { title: "The Great Migration", line: "About 1.5 million wildebeest and zebra on a year-round loop.", image: img("1564101160531-4838e8a5f4e7", 1200), imageAlt: "Wildebeest crossing a river during the Great Migration" },
      { title: "A balloon at sunrise", line: "Drift over the plains at first light, then breakfast in the bush.", image: img("1707410436272-1bcc71ecafb3", 1200), imageAlt: "Hot-air balloons over a river at sunrise" },
      { title: "Big cats of Seronera", line: "Lion, leopard and cheetah on the central plains.", image: img("1507088164404-020d1e905959", 1200), imageAlt: "Three lionesses walking through dry grass" },
      { title: "Calving season", line: "Thousands of calves born on the southern plains, January to March.", image: img("1518459384564-ecfd8e80721f", 1200), imageAlt: "Wildebeest herds on the southern plains" },
    ],
    monthIntro: "Choose a month to see where the herds usually are.",
    // TO CHECK: Safara guides must review this month-by-month text before the page is published.
    monthGuide: [
      { month: "January", season: "Calving season", where: "Southern plains and Ndutu", text: "The herds graze the short-grass plains of the south, and the first calves are born.", ...CALVING },
      { month: "February", season: "Calving season", where: "Southern plains and Ndutu", text: "The peak of the calving, with predators close by. One of the most exciting months of the year.", ...CALVING },
      { month: "March", season: "Calving season", where: "Southern plains", text: "The calves grow stronger and the herds begin to gather before the long rains.", ...CALVING },
      { month: "April", season: "Long rains", where: "Central Serengeti", text: "Green plains, fewer visitors and lower prices. The herds start moving north-west.", ...RAINS },
      { month: "May", season: "Long rains", where: "Central and western Serengeti", text: "The herds move in long columns through the centre of the park. Some camps close.", ...RAINS },
      { month: "June", season: "Dry season", where: "Grumeti and the western corridor", text: "The herds gather in the western corridor and cross the Grumeti River.", ...WEST },
      { month: "July", season: "Dry season", where: "Mara River, northern Serengeti", text: "The first herds reach the north, and the river crossings begin.", ...MARA },
      { month: "August", season: "Dry season", where: "Mara River, northern Serengeti", text: "The height of the river crossings. We place your camp close to the river.", ...MARA },
      { month: "September", season: "Dry season", where: "Mara River, northern Serengeti", text: "Crossings continue as the herds move back and forth across the river.", ...MARA },
      { month: "October", season: "Dry season", where: "Northern Serengeti", text: "The last crossings, and the herds start to turn south.", ...MARA },
      { month: "November", season: "Short rains", where: "Eastern and central Serengeti", text: "The short rains bring the herds back south through the east of the park.", ...RETURN },
      { month: "December", season: "Short rains", where: "Returning to the southern plains", text: "The herds arrive back on the southern plains, ready for the calving.", ...RETURN },
    ],
    lodgeNote: "We also use mobile tented camps that move with the herds. Ask us which camp fits your month.",
    ctaLine: "Tell us your month and we will place you where the herds are.",
  },
  zanzibar: { nameWithArticle: "Zanzibar" },
  ngorongoro: { nameWithArticle: "the Ngorongoro Crater" },
  kilimanjaro: { nameWithArticle: "Kilimanjaro" },
  bwindi: { nameWithArticle: "Bwindi" },
};

// Optional lodge details for the "Where to stay" showcase.
export type LodgeExtras = { type?: string; bestFor?: string; shortDescription?: string };
export const lodgeExtras: Record<string, LodgeExtras> = {
  "four-seasons-safari-lodge-serengeti": { type: "Luxury lodge", bestFor: "big cats and year-round game in the central Serengeti" },
};
