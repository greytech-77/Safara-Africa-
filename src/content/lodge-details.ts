// Extra, optional details for the single lodge pages (/lodges/[slug]) and the overview (/lodges).
// Every field is optional: a section with no data is hidden. Text in [brackets] is a placeholder to replace
// before publishing (see IMAGES-NEEDED.md). Photos marked STAND-IN are not of the lodge itself.

export type LodgePhoto = { image: string; alt: string };
export type LodgeDetails = {
  // Habibi in Serengeti: set confirmed to true only once the lodge has confirmed halal meals, privacy and
  // alcohol-free stays in writing. Features are short lines in both languages, e.g. { en: "Halal kitchen", ar: "مطبخ حلال" }.
  habibi?: { confirmed: boolean; features: { en: string; ar: string }[] };
  tagline?: string;
  style?: string;
  roomsSummary?: string;
  bestFor?: string;
  pairsWith?: string;
  aboutHeading?: string;
  aboutHeadingItalic?: string;
  about?: string[];
  gallery?: (LodgePhoto & { title: string; line: string })[]; // up to 6
  allPhotos?: LodgePhoto[]; // the lightbox (the gallery photos are added automatically)
  rooms?: { name: string; count?: string; image: string; description: string; features: string[] }[];
  day?: { time: string; title: string; line: string; image: string }[]; // up to 5
  location?: { text: string; mapsUrl?: string; distances: { place: string; time: string }[] };
  goodToKnow?: { children?: string; meals?: string; wifi?: string; climate?: string; accessibility?: string; nights?: string };
  ourTip?: string;
  featured?: boolean; // the feature on the overview page (per country)
  oneLine?: string; // the line on the overview page
};

const ACC = (f: string) => `/images/accomodations/${f}`;
const LOD = (f: string) => `/images/lodges/${f}`;
const GIBBS = LOD("placeholders/gibbs-farm.jpg");

export const lodgeDetails: Record<string, LodgeDetails> = {
  "gibbs-farm": {
    featured: true,
    tagline: "A working farm in the highlands, minutes from the Ngorongoro Crater.",
    style: "Farm lodge, cottages",
    roomsSummary: "[Number] cottages",
    bestFor: "Couples, families, food lovers",
    pairsWith: "Ngorongoro Crater",
    aboutHeading: "A farm in the highlands,",
    aboutHeadingItalic: "a world of its own",
    // about: the two existing paragraphs (body) are used
    gallery: [
      { image: GIBBS, alt: "Gibb’s Farm: a red-roofed cottage and a lunch table on the lawn, with forest behind", title: "Arrive in the highlands", line: "Red roofs, green lawns and the forest behind." },
      { image: ACC("Legendary-Lodge-Arusha-Sunrise.jpg"), alt: "Gardens and cottages among flowering trees at sunrise (stand-in photo)", title: "Coffee grown here", line: "[PLACEHOLDER] The farm’s own coffee, from the field to your cup." }, // STAND-IN
      { image: ACC("ArushaCoffeeLodge---Plantation-Room.jpg"), alt: "A cottage room with a fireplace and a four-poster bed (stand-in photo)", title: "Your cottage", line: "[PLACEHOLDER] A fire for the cool highland evenings." }, // STAND-IN
      { image: ACC("egendary-arusha-lodge.jpg"), alt: "Chairs and tables on a garden lawn (stand-in photo)", title: "From the garden", line: "Farm-to-table food from the lodge’s own organic vegetable farm." }, // STAND-IN
      { image: ACC("Ngorongoro-1001.jpg"), alt: "The Ngorongoro Crater seen from the forested rim", title: "Walks and quiet corners", line: "[PLACEHOLDER] Forest paths to waterfalls and caves." }, // STAND-IN
      { image: ACC("merera.jpg"), alt: "Cottages and a lit garden path at dusk (stand-in photo)", title: "Highland evenings", line: "Cool highland air and a slow dinner." }, // STAND-IN
    ],
    rooms: [
      {
        name: "Farm cottage [PLACEHOLDER]", count: "[Number] cottages", image: ACC("ArushaCoffeeLodge---Plantation-Room.jpg"), // STAND-IN
        description: "[PLACEHOLDER] A cottage among the gardens, with a sitting area and a fireplace for the cool evenings.",
        features: ["[PLACEHOLDER] Fireplace", "[PLACEHOLDER] Veranda over the gardens", "[PLACEHOLDER] Bathroom with a bath and shower"],
      },
      {
        name: "Family cottage [PLACEHOLDER]", count: "[Number] cottages", image: ACC("ArushaCoffeeLodge---Plantation-Suite-Interior.jpg"), // STAND-IN
        description: "[PLACEHOLDER] More room for families travelling together, close to the main house.",
        features: ["[PLACEHOLDER] Two bedrooms", "[PLACEHOLDER] Fireplace", "[PLACEHOLDER] Private veranda"],
      },
    ],
    day: [
      { time: "Dawn", title: "Coffee, then the crater", line: "An early start for the drive up to the crater rim.", image: GIBBS },
      { time: "Morning", title: "Down to the crater floor", line: "A day trip into the Ngorongoro Crater, with a picnic lunch.", image: ACC("Ngorongoro-1001.jpg") },
      { time: "Afternoon", title: "On the farm", line: "[PLACEHOLDER] A coffee tour, a forest walk or the spa.", image: ACC("Legendary-Lodge-Arusha-Sunrise.jpg") }, // STAND-IN
      { time: "Sunset", title: "In the garden", line: "The lawns catch the last of the light.", image: ACC("egendary-arusha-lodge.jpg") }, // STAND-IN
      { time: "Evening", title: "Dinner from the farm", line: "Food from the farm, then a quiet night.", image: ACC("merera.jpg") }, // STAND-IN
    ],
    location: {
      text: "Near Karatu in the green highlands, on the edge of the forest that leads up to the Ngorongoro Crater rim: a calm base between Tarangire, the crater and the Serengeti.",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gibb%27s+Farm+Karatu+Tanzania",
      distances: [
        { place: "Ngorongoro Crater rim", time: "[PLACEHOLDER]" },
        { place: "Lake Manyara", time: "[PLACEHOLDER]" },
        { place: "Tarangire", time: "[PLACEHOLDER]" },
        { place: "Serengeti (Naabi Hill gate)", time: "[PLACEHOLDER]" },
        { place: "Arusha", time: "[PLACEHOLDER]" },
      ],
    },
    goodToKnow: {
      children: "[PLACEHOLDER] The lodge’s children’s policy.",
      meals: "Farm-to-table, with vegetables from the lodge’s own organic farm. [PLACEHOLDER] Board basis.",
      wifi: "[PLACEHOLDER] Wi-Fi and charging in the rooms.",
      climate: "Cooler than the parks below, especially at night. Bring a warm layer.",
      accessibility: "[PLACEHOLDER] Step-free rooms and paths.",
      nights: "Two [TO CHECK]: a full day in the crater and a slower day on the farm.",
    },
    ourTip: "[PLACEHOLDER] One honest recommendation from the Safara team.",
  },

  // Lodges with more real photos: shown in a row under the about section, and in the lightbox.
  "tarangire-treetops": {
    featured: false,
    allPhotos: [
      { image: ACC("tarangire_kuro_treetops.jpg"), alt: "Treehouse rooms on stilts beside a baobab tree" },
      { image: ACC("tree-house-interior.jpg"), alt: "Inside a treehouse room, with a bed facing the bush" },
      { image: ACC("treetops.jpg"), alt: "A campfire and chairs on the grounds at dusk" },
      { image: LOD("tarangire-treetops-elephant.jpg"), alt: "An elephant drinking at a waterhole near the lodge" },
      { image: LOD("tarangire-treetops-grounds.jpg"), alt: "Paths through the grounds, with an elephant in the distance" },
      { image: LOD("tarangire-treetops-sunset.jpg"), alt: "The sun setting over the hills" },
      { image: LOD("tarangire-treetops-twilight.jpg"), alt: "Twilight over the bush" },
      { image: LOD("tarangire-treetops-dusk-elephant.jpg"), alt: "An elephant feeding in the bush at dusk" },
    ],
  },
  "four-seasons-safari-lodge-serengeti": {
    style: "Luxury lodge",
    allPhotos: [
      { image: ACC("four season pool.jpg"), alt: "A pool on a deck above the bush" },
      { image: ACC("four season night.jpg"), alt: "A candlelit table and lanterns beside the pool at sunset" },
      { image: ACC("four season..jpg"), alt: "A bedroom opening onto a deck with views over the bush" },
    ],
  },
  "giraffe-manor": { featured: true },
  "bwindi-lodge": { featured: true },
};
