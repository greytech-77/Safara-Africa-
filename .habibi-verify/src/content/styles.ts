import extra from "./data/styles.json";

export type TravelStyle = { slug: string; name: string; short: string; image: string; body: string[]; tag?: string; type?: string; points?: string[][] };
const X = extra as Record<string, { intro: string; points: string[][] }>;

export const travelStyles: TravelStyle[] = [
  { slug: "private-luxury", name: "Private luxury", short: "Exclusive camps, your own guide and complete privacy.", image: "1782070584433-1f75fbe90aca",
    body: ["Your own guide and vehicle for the whole journey, the finest camps in the best locations, and every day shaped around you.", "We plan the small things too: a private bush dinner, a balloon flight, a light-aircraft hop instead of a long drive."], type: "luxury" },
  { slug: "fly-in-safaris", name: "Fly-in safaris", short: "Link the parks and the coast by light aircraft.", image: "1707410436217-9ac6188cd762",
    body: ["Light aircraft connect the Serengeti, Ruaha, Nyerere and Zanzibar, turning a day on the road into an hour in the air with views of the plains below."], tag: "Fly-in Safari" },
  { slug: "honeymoons", name: "Honeymoons", short: "Sundowners in the Serengeti, then barefoot days on Zanzibar.", image: "1621583628955-42fbc37bf424",
    body: ["Romantic tented camps, private dinners under the stars and a slow finish on the Indian Ocean. We know the rooms with the best views."], tag: "Honeymoon Safari" },
  { slug: "family-safaris", name: "Family safaris", short: "Private guides and vehicles that move at your family’s pace.", image: "1710077539513-6d0b9cf273e2",
    body: ["Family rooms, flexible game drives, guides who love children and camps with pools for the hot afternoons. Children of all ages are welcome on a private safari."], tag: "Family Safari" },
  { slug: "group-safaris", name: "Group safaris", short: "Friends, families and clubs on one private safari.", image: "1580145575237-75fec2a0320b",
    body: ["One private safari for your whole group: vehicles, guides and camps for your party alone, planned around everyone who is coming."] },
  { slug: "great-migration", name: "Great Migration", short: "Be in the right place for the calving and the river crossings.", image: "1564101160531-4838e8a5f4e7",
    body: ["The herds move all year. We match your month to the right part of the Serengeti, from the calving plains of Ndutu to the Mara River crossings."], tag: "Great Migration" },
];

for (const s of travelStyles) {
  const x = X[s.slug];
  if (x) { s.body = [x.intro]; s.points = x.points; }
}
export const getStyle = (slug: string) => travelStyles.find((s) => s.slug === slug);
