// Extra, optional details for the single lodge pages (/lodges/[slug]) and the overview (/lodges).
// Every field is optional: a section with no data is hidden, so add facts and photos only once the lodge has confirmed them.
// Never use a photo of a different lodge here.

export type LodgePhoto = { image: string; alt: string };
export type LodgeDetails = {
  // Habibi in Serengeti: set confirmed to true only once the lodge has confirmed halal meals, privacy and
  // alcohol-free stays in writing. Features are short lines in both languages, e.g. { en: "Halal kitchen", ar: "مطبخ حلال" }.
  habibi?: { confirmed: boolean; features: { en: string; ar: string }[] };
  // hero headline: a script line, then a serif line (set in heroLines below). No heroScript: the hero shows the lodge name.
  heroScript?: string;
  heroSerif?: string;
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

// Hero headlines for the lodge pages: [script line, serif line], 2-3 words each, drawn only from the lodge's own description.
export const heroLines: Record<string, [string, string]> = {
  "tarangire-treetops": ["Sleep among", "the baobabs"],
  "four-seasons-safari-lodge-serengeti": ["Raised above", "the waterhole"],
  "andbeyond-ngorongoro-crater-lodge": ["On the rim", "of the crater"],
  "angama-mara": ["High above", "the Mara"],
  "tortilis-camp": ["In view of", "Kilimanjaro"],
  "gibbs-farm": ["A working", "coffee farm"],
  "giraffe-manor": ["Breakfast with", "the giraffes"],
  "saruni-samburu": ["Built into", "the hillside"],
  "clouds-mountain-gorilla-lodge": ["High on", "the ridge"],
  "bwindi-lodge": ["Looking into", "the forest"],
  "kyambura-gorge-lodge": ["On the edge", "of the gorge"],
  "magashi": ["On the shore", "of the lake"],
  "one-and-only-gorillas-nest": ["Among the", "eucalyptus"],
  "primate-lodge-kibale": ["Deep inside", "the forest"],
  "bisate-lodge": ["Inside a", "volcanic cone"],
  "one-and-only-nyungwe-house": ["On a", "tea estate"],
};

export const lodgeDetails: Record<string, LodgeDetails> = {
  "gibbs-farm": {
    featured: true,
    tagline: "A working farm in the highlands, minutes from the Ngorongoro Crater.",
    style: "Farm lodge, cottages",
    bestFor: "Couples, families, food lovers",
    pairsWith: "Ngorongoro Crater",
    aboutHeading: "A farm in the highlands,",
    aboutHeadingItalic: "a world of its own",
    // gallery, rooms, day, goodToKnow.children/wifi/accessibility and ourTip: ask the lodge, then add them (see the type above)
    location: {
      text: "Near Karatu in the green highlands, on the edge of the forest that leads up to the Ngorongoro Crater rim: a calm base between Tarangire, the crater and the Serengeti.",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Gibb%27s+Farm+Karatu+Tanzania",
      distances: [],
    },
    goodToKnow: {
      meals: "Farm-to-table, with vegetables from the lodge’s own organic farm.",
      climate: "Cooler than the parks below, especially at night. Bring a warm layer.",
    },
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
