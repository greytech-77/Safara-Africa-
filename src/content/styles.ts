import extra from "./data/styles.json";
import { img } from "./site";

// The travel styles, in the order of the /travel-styles overview and "Other ways to travel": the Safaris menu
// (src/content/safari-menu.ts) first. The Experiences pages are separate: src/content/experiences.ts.
//   name   the menu label and page title
//   short  the one-line pitch
//   image  a photo id in /public/images/stock, or a path starting with "/"
// The trips each style page lists come from the tours' own grouping: tripsForStyle in src/content/trip-cards.ts.
export type TravelStyle = { slug: string; name: string; short: string; image: string; body: string[]; tag?: string; type?: string; points?: string[][] };
const X = extra as Record<string, { intro: string; points: string[][] }>;

export const travelStyles: TravelStyle[] = [
  { slug: "safari-and-zanzibar", name: "Safari & Beach", short: "Game drives, then barefoot days on the beach.", image: "1575999502951-4ab25b5ca889",
    body: ["A week of game drives in the northern parks, then a short flight to Zanzibar for white sand, Stone Town and the Indian Ocean."],
    points: [["Safari first", "Tarangire, Serengeti and Ngorongoro Crater with your own guide."], ["A short flight", "Fly from Serengeti or Arusha to Zanzibar in about an hour."], ["Time to rest", "Beach days, a spice tour or Stone Town at your own pace."]] },
  { slug: "honeymoons", name: "Honeymoon & Couples", short: "Sundowners in Serengeti, then barefoot days on Zanzibar.", image: "1621583628955-42fbc37bf424",
    body: ["Romantic tented camps, private dinners under the stars and a slow finish on the Indian Ocean."], tag: "Honeymoon Safari" },
  { slug: "private-luxury", name: "Luxury Safaris", short: "The finest camps and lodges in the best places, at every stop.", image: "1782070584433-1f75fbe90aca",
    body: ["Your own guide and vehicle for the whole journey, the finest camps in the best locations, and every day shaped around you.", "We plan the small things too: a private bush dinner, a balloon flight, a light-aircraft hop instead of a long drive."], type: "luxury" },
  { slug: "mid-range", name: "Mid-range Safaris", short: "Comfortable lodges and camps, your own guide and vehicle, at a fair price.", image: "/images/hero/gazelles-grazing-plains.jpg",
    body: ["Comfortable lodges and tented camps in the parks, chosen for where they are, with your own guide and vehicle for the whole trip."],
    points: [["Comfortable camps", "Lodges and tented camps in or close to the parks, chosen for where they are."], ["Your own guide", "A private vehicle, so the days run at your pace."], ["Mix and match", "Ask us to move up to a luxury camp for a night or two where it matters most to you."]] },
  { slug: "family-safaris", name: "Family Safari", short: "Private guides and vehicles that move at your family’s pace.", image: "1710077539513-6d0b9cf273e2",
    body: ["Family rooms, flexible game drives, guides who love children and camps with pools for the hot afternoons. Children of all ages are welcome on a private safari."], tag: "Family Safari" },
  { slug: "great-migration", name: "Great Migration", short: "Be in the right place for the calving and the river crossings.", image: "1564101160531-4838e8a5f4e7",
    body: ["The herds move all year. We match your month to the right part of Serengeti, from the calving plains of Ndutu to the Mara River crossings."], tag: "Great Migration" },
  { slug: "classic-safari", name: "Wildlife & Big Five", short: "Game drives in the great parks of Tanzania and Kenya, for the Big Five.", image: "1580145575237-75fec2a0320b",
    body: ["Game drives in the great parks of Tanzania and Kenya, from Serengeti and Ngorongoro Crater to Maasai Mara, with your own guide and vehicle on most trips."],
    points: [["The great parks", "Serengeti, Ngorongoro Crater, Tarangire, Maasai Mara and more, each very different."], ["The Big 5", "Lion, leopard, elephant, buffalo and, in the crater, black rhino."], ["Your own guide", "A private vehicle, so you stop where you want for as long as you want."]] },
  { slug: "gorillas-and-primates", name: "Gorillas & Primates", short: "Mountain gorillas and chimps in Rwanda and Uganda.", image: "1653645800971-b46f2322da3c",
    body: ["An hour with a family of mountain gorillas in the forests of Rwanda or Uganda, and chimpanzees in Kibale. Permits are limited, so we plan these trips well ahead."],
    points: [["Gorilla permits", "We book your permits early, as soon as your dates are set."], ["Rwanda or Uganda", "Volcanoes for a short trip, Bwindi and Kibale for gorillas and chimps."], ["Easy to add on", "Pairs well with a safari in Tanzania or Kenya."]] },
  { slug: "friends-and-small-groups", name: "Friends & Small Groups", short: "One private safari for your whole crew.", image: "/images/hero/group-safari-picnic.jpg",
    body: ["One private safari for your whole group: vehicles, guides and camps for your party, planned around everyone who is coming."] },
];

for (const s of travelStyles) {
  const x = X[s.slug];
  if (x) { s.body = [x.intro]; s.points = x.points; }
}
export const getStyle = (slug: string) => travelStyles.find((s) => s.slug === slug);

// The style’s photo as a URL (a stock id, or a path of its own)
export const styleImage = (s: Pick<TravelStyle, "image">) => (s.image.startsWith("/") ? s.image : img(s.image));
