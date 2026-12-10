// Content for the country page template (Tanzania, Kenya, Uganda, Rwanda). Every field is optional:
// a section without data is hidden. Text in [brackets] is a placeholder for the Safara team to write.
import { img } from "./site";

export type Region = { name: string; label: string; title: string; text: string; image: string; imageAlt: string; places: string[] };
export type Reason = { title: string; line: string; image?: string; imageAlt?: string; link?: string };
export type Season = { months: string; name: string; text: string };
export type EssentialIcon = "plane" | "passport" | "shield" | "money" | "language" | "health";
export type Essential = { icon: EssentialIcon; title: string; text: string; link?: { label: string; href: string } };

export type CountryPage = {
  heroLabel?: string;
  heroLine?: string;
  heroImage?: string;
  heroAlt?: string;
  highlights?: string[]; // 5 short items for the hero strip
  whyStatement?: [string, string]; // [plain part, italic last sentence]
  regionsIntro?: string;
  regions?: Region[];
  reasons?: Reason[];
  seasons?: Season[];
  seasonsLink?: { label: string; href: string };
  essentials?: Essential[];
  essentialsCheckedOn?: string;
  culture?: { image?: string; imageAlt?: string; paragraphs: string[] };
  continueLine?: string; // line on this country's tile in "Continue across East Africa"
  ctaHeading?: [string, string];
  ctaLine?: string;
};

export const countryPages: Record<string, CountryPage> = {
  tanzania: {
    heroLabel: "East Africa · Our home",
    heroLine: "The Serengeti, Kilimanjaro and Zanzibar, all in one country",
    heroImage: img("1489392191049-fc10c97e64b6", 2400),
    heroAlt: "Snow-capped Mount Kilimanjaro above the plains",
    highlights: ["Great Migration", "Kilimanjaro climbs", "Ngorongoro Crater", "Zanzibar beaches", "Chimpanzees at Mahale"],
    whyStatement: ["A country of great herds, ancient craters, Africa’s highest mountain and a spice-scented coast.", "We live here, and we would love to show you."],
    regionsIntro: "Five very different regions. Most journeys combine two: a safari circuit, then the mountain or the coast.",
    regions: [
      { name: "Northern circuit", label: "The classic safari", title: "Plains, craters and the Great Migration", text: "Tanzania’s best-known parks lie a short drive from Arusha: the Serengeti and its herds, the wildlife-filled Ngorongoro Crater, and Tarangire’s baobabs and elephants.", image: img("1507088164404-020d1e905959", 1400), imageAlt: "Lionesses walking through dry grass in the northern parks", places: ["serengeti", "ngorongoro", "tarangire", "lake-manyara", "arusha-national-park"] },
      { name: "Southern circuit", label: "Wild and remote", title: "Rivers, wild dog and very few vehicles", text: "Large, quiet parks reached by light aircraft: boat safaris on the Rufiji in Nyerere, big predators in Ruaha, and Mikumi within reach of Dar es Salaam.", image: img("1673283961733-244a7879ac2d", 1400), imageAlt: "A river in Nyerere National Park", places: ["nyerere", "ruaha", "mikumi"] },
      { name: "Coast & islands", label: "Bush to beach", title: "Warm water after the dust of the parks", text: "Zanzibar’s Stone Town and white beaches, the quieter islands of Pemba and Mafia, and Saadani, where the bush meets the Indian Ocean.", image: img("1575999502951-4ab25b5ca889", 1400), imageAlt: "Turquoise water and a white-sand beach on Zanzibar", places: ["zanzibar", "pemba", "mafia", "saadani"] },
      { name: "Mountains", label: "Treks and climbs", title: "Africa’s highest summit, and gentler walks", text: "Kilimanjaro and Mount Meru for climbers, the green Usambara hills for village walks, and the active volcano of Ol Doinyo Lengai.", image: img("1631646109248-a7264aae1790", 1400), imageAlt: "Acacia trees in front of Mount Kilimanjaro", places: ["kilimanjaro", "mount-meru", "usambara", "ol-doinyo-lengai"] },
      { name: "Western Tanzania", label: "True wilderness", title: "Chimpanzees on the shores of Lake Tanganyika", text: "Mahale’s forested mountains drop to the lake, home to habituated chimpanzees. Remote, reached by light aircraft and boat.", image: img("1742328114761-18b9304e0c95", 1400), imageAlt: "A chimpanzee in the forest", places: ["mahale"] },
    ],
    reasons: [
      { title: "The Great Migration", line: "About 1.5 million wildebeest on a year-round loop through the Serengeti.", image: img("1564101160531-4838e8a5f4e7", 400), imageAlt: "Wildebeest crossing a river", link: "/travel-styles/great-migration" },
      { title: "Climb Kilimanjaro", line: "Africa’s highest mountain, with no climbing skills needed.", image: img("1489392191049-fc10c97e64b6", 400), imageAlt: "Snow cap of Mount Kilimanjaro", link: "/destinations/kilimanjaro" },
      { title: "Ngorongoro Crater", line: "A volcanic crater full of wildlife, from lions to black rhino.", image: img("1507088164404-020d1e905959", 400), imageAlt: "Lionesses in dry grass", link: "/destinations/ngorongoro" },
      { title: "Zanzibar", line: "Stone Town, spice farms and white-sand beaches after your safari.", image: img("1575999502951-4ab25b5ca889", 400), imageAlt: "A white-sand beach on Zanzibar", link: "/destinations/zanzibar" },
      { title: "Wild south and west", line: "Ruaha, Nyerere and Mahale, for travellers who want the wild to themselves.", image: img("1737284274116-3b7c77905343", 400), imageAlt: "Wilderness in Ruaha National Park", link: "/destinations/ruaha" },
    ],
    seasons: [
      { months: "June – October", name: "Dry season", text: "The easiest time for game viewing, with thinner bush and animals near water. River crossings in the northern Serengeti from July." },
      { months: "November – March", name: "Short rains and calving", text: "Short showers and green plains. January to March is calving season on the southern Serengeti plains." },
      { months: "April – May", name: "Green season", text: "The long rains. Some camps close, but the parks are quiet and prices are lower." },
    ],
    seasonsLink: { label: "The migration, month by month", href: "/journal/great-migration-month-by-month" },
    essentials: [
      { icon: "plane", title: "Getting there", text: "Kilimanjaro (JRO) for the northern parks, Dar es Salaam (DAR) for the south, Zanzibar (ZNZ) for the coast." },
      { icon: "passport", title: "Visas", text: "[PLACEHOLDER] To be written by the Safara team; visa rules change." },
      { icon: "shield", title: "Travel insurance", text: "Since 1 October 2026, every foreign visitor to mainland Tanzania must buy the government policy, about $44. Zanzibar has its own rules.", link: { label: "Read more", href: "/journal/tanzania-mandatory-travel-insurance" } },
      { icon: "money", title: "Money", text: "The Tanzanian shilling is the local currency. [PLACEHOLDER] Safara’s advice on US dollars, cards and tipping." },
      { icon: "language", title: "Language", text: "Swahili and English, with jambo (hello) and asante (thank you)." },
      { icon: "health", title: "Health", text: "[PLACEHOLDER] Vaccination and malaria advice. Check with your doctor before you travel." },
    ],
    essentialsCheckedOn: "[PLACEHOLDER: date]",
    culture: {
      paragraphs: [
        "Tanzania is home to more than 120 peoples, from the Maasai of the northern plains to the Swahili communities of the coast, held together by one shared language, Swahili.",
        "[PLACEHOLDER] The cultural experiences Safara offers, written by the Safara team. Only respectful, community-led visits.",
      ],
    },
    ctaHeading: ["Your Tanzania,", "planned in Arusha"],
    ctaLine: "Tell us your dates and what you would love to see. We reply within one working day.",
  },
  kenya: {
    heroLine: "The Maasai Mara, Amboseli and Samburu",
    continueLine: "The Maasai Mara, Amboseli and Samburu",
    essentials: [
      { icon: "plane", title: "Getting there", text: "Most visitors fly into Nairobi (NBO)." },
      { icon: "passport", title: "Visas", text: "[PLACEHOLDER] To be written by the Safara team; entry rules change." },
      { icon: "money", title: "Money", text: "The Kenyan shilling is the local currency. [PLACEHOLDER] Safara’s advice on cards and tipping." },
      { icon: "language", title: "Language", text: "Swahili and English." },
      { icon: "health", title: "Health", text: "[PLACEHOLDER] Vaccination and malaria advice. Check with your doctor before you travel." },
    ],
  },
  uganda: {
    heroLine: "Gorillas in Bwindi and chimpanzees in Kibale",
    continueLine: "Gorillas in Bwindi and chimpanzees in Kibale",
    essentials: [
      { icon: "plane", title: "Getting there", text: "International flights land at Entebbe (EBB), near Kampala." },
      { icon: "passport", title: "Visas", text: "[PLACEHOLDER] To be written by the Safara team; entry rules change." },
      { icon: "money", title: "Money", text: "The Ugandan shilling is the local currency. [PLACEHOLDER] Safara’s advice on cards and tipping." },
      { icon: "language", title: "Language", text: "English and Swahili are the official languages." },
      { icon: "health", title: "Health", text: "[PLACEHOLDER] Vaccination and malaria advice. Check with your doctor before you travel." },
    ],
    ctaHeading: ["Your Uganda,", "planned with you"],
  },
  rwanda: {
    heroLine: "Volcanoes National Park, Nyungwe and Akagera",
    continueLine: "Volcanoes National Park, Nyungwe and Akagera",
    essentials: [
      { icon: "plane", title: "Getting there", text: "International flights land at Kigali (KGL)." },
      { icon: "passport", title: "Visas", text: "[PLACEHOLDER] To be written by the Safara team; entry rules change." },
      { icon: "money", title: "Money", text: "The Rwandan franc is the local currency. [PLACEHOLDER] Safara’s advice on cards and tipping." },
      { icon: "language", title: "Language", text: "Kinyarwanda, English, French and Swahili." },
      { icon: "health", title: "Health", text: "[PLACEHOLDER] Vaccination and malaria advice. Check with your doctor before you travel." },
    ],
  },
};
