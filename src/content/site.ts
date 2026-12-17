// SETTINGS: the one file the owner edits.
// Anything still `null` (or an empty list) is simply not shown on the website: no placeholders, no invented facts.
// Fill a value in and it appears everywhere it belongs (header, footer, trip pages, PDFs, search-engine data).

export const site = {
  name: "Safara Africa Expeditions",
  shortName: "Safara Africa",
  tagline: "Private, tailor-made safaris in East Africa",
  description:
    "Safara Africa Expeditions plans private safaris, gorilla treks, Kilimanjaro climbs and Zanzibar beach holidays in Tanzania, Kenya, Uganda and Rwanda.",
  email: "info@safaraafrica.com",

  // ---------- 1. How people reach you ----------
  phone: null as string | null, //            e.g. "+255 712 345 678"
  whatsapp: null as string | null, //         digits only with country code, e.g. "255712345678"
  address: null as string[] | null, //        e.g. ["Sokoine Road", "Arusha", "Tanzania"]
  hours: [
    ["Monday to Friday", "8:30 - 17:30"],
    ["Saturday", "9:00 - 14:00"],
    ["Sunday", "Closed"],
  ],
  // Full profile links, not just https://instagram.com/
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    tripadvisor: null as string | null,
  },

  // ---------- 2. Proof. Only add what you hold a certificate for ----------
  // Tanzanian tour operator (TALA) licence number. Until it is here the site never says "licensed".
  licenceNumber: null as string | null, //    e.g. "012345"
  // Memberships: id must be one of the logos in components/Accreditation.tsx: "tato" | "atta" | "amref" | "tawima" | "black-earth"
  memberships: [] as { id: string; detail?: string }[], // e.g. [{ id: "tato", detail: "Member No. 123" }]
  // Ways to pay you can accept today: "visa" | "mastercard" | "amex" | "pesapal" | "bank"
  payments: [] as string[],
  // Real review score, copied from the live profile, with its link
  rating: null as { platform: string; score: string; count: number; url: string } | null,
  // One real guest review for the homepage, with the guest's permission
  review: null as { quote: string; name: string; country: string } | null,

  // ---------- 3. The founder (homepage and About page) ----------
  founder: null as { name: string; role: string; photo: string; letter: string[] } | null,
  // e.g. { name: "…", role: "Founder", photo: "/images/team/founder.jpg", letter: ["First paragraph…", "Second…"] }
};

// ---------- 4. What is on sale ----------
// All content stays in src/content/data. This list only decides what visitors can see.
export const publish = {
  // Countries shown on the site. Take a name out to hide that country everywhere (menu, trips, lodges, forms).
  countries: ["Tanzania", "Kenya", "Uganda", "Rwanda"] as string[],
  // Trips kept off the site for now (one-day trips pull the brand towards the budget market).
  heldTours: ["tarangire-day-trip", "ngorongoro-crater-day-trip"] as string[],
  // Trips whose price in tours.json looks too low against public park fees and lodge rates.
  // They say "Price on request" until you have costed them. Remove a line to show its price again.
  priceOnRequest: [
    "tanzania-luxury",
    "tanzania-fly-in",
    "kilimanjaro-machame-7-days",
    "kilimanjaro-lemosho-8-days",
    "kilimanjaro-marangu-6-days",
    "mount-meru-4-days",
    "kenya-mara-amboseli",
    "kenya-samburu-mara-fly-in",
    "uganda-gorillas-chimps",
    "rwanda-gorilla-trek",
    "rwanda-primates-akagera",
  ] as string[],
  // The /habibi-in-serengeti page and its links. It promises Arabic-speaking guides and halal kitchens: get both confirmed in writing.
  habibi: true,
  // /team and its menu link. People appear there once src/content/team.ts has their real names.
  team: true,
  // Draft notes on the Terms and Privacy pages. Set to true after a lawyer has approved the text.
  legalApproved: false,
};

// The reply promise, used everywhere so it always says the same thing.
export const REPLY = "within one working day";

// Photos are stored in public/images/stock/<id>.jpg (next/image makes the smaller sizes).
// To add one: save it there as a JPG about 2000px wide and use its file name as the id.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const img = (id: string, w?: number) => `/images/stock/${id}.jpg`;
