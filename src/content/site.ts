// Company details. Replace the placeholders (phone, address, licence numbers) with your real details.
export const site = {
  name: "Safara Africa Expeditions",
  shortName: "Safara Africa",
  tagline: "Private, tailor-made safaris across Tanzania",
  description:
    "Safara Africa Expeditions is an Arusha-based tour operator crafting private safaris, Kilimanjaro climbs and Zanzibar beach holidays across Tanzania and East Africa.",
  phone: "+255 000 000 000",
  whatsapp: "255000000000",
  email: "info@safaraafrica.com",
  address: ["Street address", "Area", "Arusha", "Tanzania"],
  hours: [
    ["Monday to Friday", "8:30 – 17:30"],
    ["Saturday", "9:00 – 14:00"],
    ["Sunday", "Closed"],
  ],
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    tripadvisor: "https://tripadvisor.com/",
  },
  // Shown in the trust band. Fill in licence/member numbers before going live.
  credentials: [
    { name: "TALA licensed", detail: "Licence No. ____" },
    { name: "TATO member", detail: "Member No. ____" },
    { name: "KPAP partner", detail: "Fair treatment of Kilimanjaro porters" },
  ],
  // Sample figures copied from the existing site. Replace with your real profile links and scores.
  reviewsAreSamples: true, // set to false once the figures below are your real ones
  reviews: [
    { platform: "Tripadvisor", score: "5.0", count: 128 },
    { platform: "SafariBookings", score: "4.9", count: 64 },
    { platform: "Google", score: "4.9", count: 87 },
    { platform: "Trustpilot", score: "4.8", count: 41 },
  ],
};

export const img = (id: string, w = 2000) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;
