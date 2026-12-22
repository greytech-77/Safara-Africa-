// Experiences: the eight things people come for, shown on /experiences, the home page, destination pages and the
// /tours Experience filter. Three open their travel-style page; the rest have their own page at /experiences/<slug>,
// all drawn by one template (src/app/experiences/[slug]/page.tsx) from the data below. To add an experience, add an
// entry to EXPERIENCE_PAGES: no new code is needed.
//
// A page stays a DRAFT (hidden everywhere, its address not built) until it has a real photo, confirmed facts and at
// least one tour. `needs` lists what is still missing, for the owner.
// Facts: only what the tours themselves say. Leave a fact out rather than guess it; it is then hidden.
import type { TourGroup } from "./itinerary-core";

// A tour with this experience. how: in the trip price, or an extra. days: the day labels (exactly as in the day plan)
// whose "Optional extra" note is this experience; that note then links to the page.
export type TourLink = { slug: string; how: "included" | "optional"; days?: string[] };

export type ExperiencePage = {
  slug: string;
  name: string; // card and filter label
  title: string; // the page name in full
  hero: [string, string]; // the page heading as the travel-style pages show it: plain, then italic
  script: string; // the short handwritten line above the introduction
  seoTitle: string;
  metaDescription: string;
  line: string; // one line for cards
  image: string | null; // null until there is a photo we own or are licensed to use
  imageAlt: string;
  imagePosition?: string; // a Tailwind object-position class, written out in full, e.g. "object-[center_60%]"
  intro: [string, string]; // two short sentences: the first is shown large, the second below it
  facts: { where?: string; bestTime?: string; howLong?: string; price?: string };
  tours: TourLink[];
  confirmed: boolean; // the facts above have been checked
  needs: string[]; // what is missing (prices, seasons…), whether or not the page is live
  contact: string; // what the enquiry form's "trip" field says when opened from the page
};

export const EXPERIENCE_PAGES: ExperiencePage[] = [
  {
    slug: "game-drives",
    name: "Game Drives",
    title: "Game drives",
    hero: ["Game","drives"],
    script: "Out on the plains",
    seoTitle: "Private game drives in Tanzania, Kenya, Uganda and Rwanda",
    metaDescription: "Game drives with your own guide in Serengeti, Ngorongoro Crater, Maasai Mara, Amboseli and more. See the safaris built around them, with prices.",
    line: "Long days on the plains with your guide, stopping wherever the animals are.",
    image: "/images/hero/family-game-drive-topi.jpg",
    imageAlt: "A safari vehicle with guests in tall golden grass as three topi antelope run past",
    imagePosition: "object-[center_60%]",
    intro: [
      "Most of a safari is spent out on the plains with your guide, following tracks and stopping wherever the animals are.",
      "Every trip below is built around game drives, from three days in the northern parks to twelve days that end on the beach.",
    ],
    facts: {
      where: "Serengeti, Ngorongoro Crater, Tarangire, Ruaha and Nyerere in Tanzania; Maasai Mara, Amboseli, Samburu and Lake Nakuru in Kenya; Ishasha in Uganda; Akagera in Rwanda",
      price: "Included in the trip price",
    },
    tours: [
      "northern-circuit-classic-7-days", "tarangire-manyara-ngorongoro-3-days", "serengeti-ngorongoro-4-days", "tarangire-serengeti-ngorongoro-5-days",
      "zanzibar-nyerere-fly-in", "tanzania-luxury", "kenya-mara-amboseli", "kenya-samburu-mara-fly-in",
      "great-migration-river-crossings-9-days", "great-migration-calving-8-days", "great-migration-central-serengeti-8-days", "migration-safari-8-days",
      "safari-and-zanzibar-11-days", "great-migration-and-zanzibar-12-days", "honeymoon-bush-and-beach-10-days", "tanzania-fly-in",
      "uganda-gorillas-chimps", // game drive through Ishasha on the way to Bwindi
      "rwanda-primates-akagera", // "Game drive in Akagera" in the price
    ].map((slug) => ({ slug, how: "included" as const })),
    confirmed: true,
    needs: ["Best time: not given as a whole, as it differs by park", "How long: a typical game drive length is not stated in the tours"],
    contact: "Game drives",
  },
  {
    slug: "hot-air-balloon",
    name: "Hot-Air Balloon",
    title: "Hot-air balloon",
    hero: ["Hot-air","balloon"],
    script: "Above the herds",
    seoTitle: "Hot-air balloon flights over Serengeti and Maasai Mara",
    metaDescription: "Drift over Serengeti or Maasai Mara at sunrise in a hot-air balloon, then land to breakfast in the bush. See the safaris that include it or offer it as an extra.",
    line: "Lift off before sunrise and drift low over the plains as the light comes up.",
    image: "/images/hero/balloon-over-serengeti.jpg",
    imageAlt: "A yellow and grey hot-air balloon floating low over the Serengeti plains",
    imagePosition: "object-[center_40%]",
    intro: [
      "You lift off before sunrise and drift low over the plains while the herds below begin to move.",
      "On the trips below, the flight ends with breakfast laid out in the bush.",
    ],
    facts: {
      where: "Serengeti in Tanzania and Maasai Mara in Kenya",
      howLong: "About an hour in the air",
      price: "Included on Tanzania Luxury; on request as an extra",
    },
    tours: [
      { slug: "tanzania-luxury", how: "included" },
      { slug: "northern-circuit-classic-7-days", how: "optional", days: ["Day 4"] },
      { slug: "serengeti-ngorongoro-4-days", how: "optional", days: ["Day 2"] },
      { slug: "tarangire-serengeti-ngorongoro-5-days", how: "optional", days: ["Day 3"] },
      { slug: "great-migration-calving-8-days", how: "optional", days: ["Day 6"] },
      { slug: "great-migration-central-serengeti-8-days", how: "optional", days: ["Day 5"] },
      { slug: "safari-and-zanzibar-11-days", how: "optional", days: ["Day 5"] },
      { slug: "tanzania-fly-in", how: "optional", days: ["Day 4"] },
      { slug: "kenya-samburu-mara-fly-in", how: "optional", days: ["Day 7"] },
      { slug: "honeymoon-bush-and-beach-10-days", how: "optional" }, // "an optional sunrise balloon flight", Days 3–5
      { slug: "migration-safari-8-days", how: "optional" }, // "Optional hot-air balloon safari" (not included)
    ],
    confirmed: true,
    needs: ["Price of the flight as an extra", "Best time of year"],
    contact: "Hot-air balloon flight",
  },
  {
    slug: "bush-dining-and-sundowners",
    name: "Bush Dining & Sundowners",
    title: "Bush dining & sundowners",
    hero: ["Bush dining","& sundowners"],
    script: "When the engine stops",
    seoTitle: "Bush breakfasts, bush dinners and sundowners on safari",
    metaDescription: "A drink on a granite kopje as the sun goes down, or breakfast under the trees after a balloon flight. See the safaris that include a sundowner or a bush meal.",
    line: "A drink as the sun goes down, or a meal laid out under the trees.",
    image: "/images/hero/group-safari-picnic.jpg",
    imageAlt: "Guests beside their safari vehicle under an acacia tree while a meal is laid out on the plains",
    imagePosition: "object-[center_60%]",
    intro: [
      "Some of the best hours of a safari come when the engine stops: a cold drink on a granite kopje as the sky turns red, or a meal laid out under an acacia.",
      "These are the trips that include one, or offer one as an extra.",
    ],
    facts: { where: "Tarangire and Serengeti in Tanzania; Maasai Mara in Kenya" },
    tours: [
      { slug: "tanzania-luxury", how: "included" }, // bush breakfast after the balloon; sundowner on a kopje
      { slug: "honeymoon-bush-and-beach-10-days", how: "included" }, // sundowner over the river; a private bush dinner on request
      { slug: "tanzania-fly-in", how: "optional" }, // bush breakfast after the optional balloon flight
      { slug: "kenya-samburu-mara-fly-in", how: "optional" }, // bush breakfast after the optional balloon flight
    ],
    confirmed: true,
    needs: ["Price of a bush dinner or sundowner as an extra", "Best time of year", "How long"],
    contact: "Bush dining or a sundowner",
  },
  {
    slug: "maasai-and-hadzabe-culture",
    name: "Maasai & Hadzabe Culture",
    title: "Maasai & Hadzabe culture",
    hero: ["Maasai & Hadzabe","culture"],
    script: "People of the land",
    seoTitle: "Maasai and Hadzabe cultural visits in Tanzania",
    metaDescription: "Meet Maasai families in the Rift Valley and the Ngorongoro highlands, and hear how they live alongside their herds and the wildlife.",
    line: "Time with the herding families of the Rift Valley and the highlands.",
    image: null,
    imageAlt: "",
    intro: [
      "Spend a morning with a Maasai family and hear how they live alongside their cattle and the wildlife of the Rift Valley.",
      "On the trips below, a village visit is part of the day or can be added on the way.",
    ],
    facts: { where: "Lake Natron and the Ngorongoro highlands, Tanzania" },
    tours: [
      { slug: "ol-doinyo-lengai-natron", how: "included" }, // Maasai village visit, Day 3
      { slug: "northern-circuit-classic-7-days", how: "optional", days: ["Day 6"] }, // Maasai village visit on the way to the rim
    ],
    confirmed: false, // the title promises the Hadzabe, and no tour includes them yet
    needs: [
      "A photo you own or are licensed to use (the culture photos in the project come from lodge material)",
      "Hadzabe: no tour includes a Hadzabe visit. Add one to a tour, or rename the page to Maasai culture",
      "Price, best time and how long",
    ],
    contact: "A Maasai or Hadzabe cultural visit",
  },
  {
    slug: "zanzibar-and-ocean",
    name: "Zanzibar & Ocean",
    title: "Zanzibar & ocean",
    hero: ["Zanzibar","& ocean"],
    script: "Salt air and soft sand",
    seoTitle: "Zanzibar, Mafia and Pemba: beach and ocean trips",
    metaDescription: "White sand, warm water and reefs on Zanzibar, Mafia and Pemba, on their own or after a safari, with snorkelling, dhow cruises and whale sharks in season.",
    line: "White sand, reefs and slow days on the islands of the Indian Ocean.",
    image: "/images/hero/zanzibar-dhow-turquoise-sea.jpg",
    imageAlt: "A wooden boat moored in turquoise water off Zanzibar, with a catamaran sailing behind",
    imagePosition: "object-[30%_center]",
    intro: [
      "Finish a safari, or start a holiday, on the islands: Stone Town and the beaches of Zanzibar, whale sharks off Mafia and the reefs of Pemba.",
      "Snorkelling, dhow cruises and Stone Town tours can be added on several of the trips below.",
    ],
    facts: {
      where: "Zanzibar, Mafia and Pemba, Tanzania",
      bestTime: "Zanzibar: June–October and December–February. Mafia: October–March. Pemba: June–February",
    },
    tours: [
      { slug: "zanzibar-beach-escape", how: "included", days: ["Day 4", "Day 5"] },
      { slug: "mafia-whale-sharks", how: "included" },
      { slug: "pemba-island-escape", how: "included" },
      { slug: "safari-and-zanzibar-11-days", how: "included", days: ["Day 9", "Day 10"] },
      { slug: "honeymoon-bush-and-beach-10-days", how: "included" },
      { slug: "great-migration-and-zanzibar-12-days", how: "included" },
      { slug: "tanzania-fly-in", how: "included", days: ["Day 10"] },
    ],
    confirmed: true,
    needs: ["Prices of snorkelling, dhow and Stone Town extras", "How long"],
    contact: "Zanzibar and the ocean",
  },
];

export const isLive = (p: ExperiencePage) => !!p.image && p.confirmed && p.tours.length > 0;
export const livePages = EXPERIENCE_PAGES.filter(isLive);
export const getExperiencePage = (slug: string) => EXPERIENCE_PAGES.find((p) => p.slug === slug);

// The eight, in menu order. Three are travel-style pages, matched to tours by their tour group.
export type ExperienceCard = { key: string; name: string; href: string; line: string; image: string; alt: string; group?: TourGroup; page?: ExperiencePage };
const STYLE_CARDS: Record<string, ExperienceCard> = {
  honeymoon: { key: "honeymoon", name: "Honeymoon", href: "/travel-styles/honeymoons", group: "honeymoon", line: "Sundowners in Serengeti, then barefoot days on Zanzibar.", image: "/images/stock/1707410436272-1bcc71ecafb3.jpg", alt: "Hot-air balloons drifting over a river at sunrise" },
  migration: { key: "migration", name: "Great Migration", href: "/travel-styles/great-migration", group: "migration", line: "In the right place for the calving and the river crossings.", image: "/images/stock/1564101160531-4838e8a5f4e7.jpg", alt: "Wildebeest herds crossing a river" },
  gorillas: { key: "gorillas", name: "Gorilla & Chimp Trekking", href: "/travel-styles/gorillas-and-primates", group: "gorillas", line: "An hour with mountain gorillas, and chimpanzees in the forest.", image: "/images/hero/rwanda-gorilla.jpg", alt: "A mountain gorilla among ferns and leaves in the forest" },
};
const ORDER = ["honeymoon", "migration", "gorillas", "game-drives", "hot-air-balloon", "bush-dining-and-sundowners", "maasai-and-hadzabe-culture", "zanzibar-and-ocean"];
export const EXPERIENCE_CARDS: ExperienceCard[] = [
  ...ORDER.flatMap((k) => {
    if (STYLE_CARDS[k]) return [STYLE_CARDS[k]];
    const p = livePages.find((x) => x.slug === k);
    return p ? [{ key: p.slug, name: p.name, href: `/experiences/${p.slug}`, line: p.line, image: p.image!, alt: p.imageAlt, page: p }] : [];
  }),
  // experiences added later, after the eight
  ...livePages.filter((p) => !ORDER.includes(p.slug)).map((p) => ({ key: p.slug, name: p.name, href: `/experiences/${p.slug}`, line: p.line, image: p.image!, alt: p.imageAlt, page: p })),
];

// The experiences a tour has (keys of EXPERIENCE_CARDS)
export const experiencesOfTour = (t: { slug: string; groups: TourGroup[] }) =>
  EXPERIENCE_CARDS.filter((c) => (c.group ? t.groups.includes(c.group) : c.page!.tours.some((l) => l.slug === t.slug))).map((c) => c.key);
