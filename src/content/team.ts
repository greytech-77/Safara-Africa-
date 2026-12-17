// The team page (/team): people, departments and the words on the page. Everything is edited here.
//
// TO ADD A PERSON: put their portrait in public/images/team/<slug>.jpg (4:5, about 1000×1250px) and add them to `people`.
// Only add people who have agreed to be listed. Someone without a portrait file is not shown on the live site.
import fs from "node:fs";
import path from "node:path";

export type Department = "guides" | "planning" | "behind-the-scenes";

export type TeamMember = {
  slug: string; //           "amina-juma": also the link /team#amina-juma
  name: string;
  role: string; //           "Senior Safari Guide"
  department: Department;
  photo: string; //          "/images/team/amina-juma.jpg"
  quote: string; //          a favourite moment, in their own words. Keep it under 90 letters so it fits on the photo
  languages: string[]; //    ["English", "Swahili", "Arabic"]
  since: number | null; //   year joined
  order: number; //          within the department
  showOnHomepage?: boolean;
  arabicSpeaking?: boolean;
  // Fill this in as well for an Arabic-speaking guide: the same person then appears under "Your guides" on Habibi in Serengeti.
  habibi?: { nameAr: string; dialect: { en: string; ar: string }; parks: { en: string; ar: string }; videoUrl?: string; captionsEn?: string; captionsAr?: string };
  translations?: { ar?: { name?: string; role: string; quote: string } };
};

const people: TeamMember[] = [
  // {
  //   slug: "amina-juma", name: "Amina Juma", role: "Senior Safari Guide", department: "guides",
  //   photo: "/images/team/amina-juma.jpg", quote: "…", languages: ["English", "Swahili"], since: 2021, order: 1,
  // },
];

export const teamPage = {
  // TO REPLACE with a photo of the whole team in the garden, landscape, at least 2400px wide
  heroImage: "/images/accomodations/Legendary-Lodge-Arusha-Sunrise.jpg",
  heroAlt: "Sunrise over a lodge garden with purple jacaranda trees in Arusha, Tanzania",
  intro: {
    statement: "Every safari we plan is the work of the people on this page: the guides who read the land, the planners who check every detail, and the team who answers at any hour.",
    // TO ADD, from the business: the year Safara began, who founded it and why, and how the team has grown
    history: "We are a Tanzanian company, based in Arusha, planning private journeys across Tanzania, Kenya, Uganda and Rwanda. To our guides, our planners and everyone who works behind the scenes, and to every guest who trusts us with a journey: asante sana.",
    historyLink: { label: "Our history", href: "/about" },
  },
  departments: [
    { key: "guides", name: "Our guides", line: "Licensed guides who read the land, the light and the wildlife, and turn every drive into a story." },
    { key: "planning", name: "Planning and reservations", line: "The people who listen first, design your trip and confirm every detail before you fly." },
    { key: "behind-the-scenes", name: "Behind the scenes", line: "Watching over every trip on the road, and sharing our guests’ stories with the world." },
  ] as { key: Department; name: string; line: string }[],
};

const hasPhoto = (m: TeamMember) => fs.existsSync(path.join(process.cwd(), "public", m.photo));

// The people on the live site: real, with a portrait
export const teamMembers = people.filter(hasPhoto).sort((a, b) => a.order - b.order);

// Example people, so the design can be seen before the real ones are in. Only on your own computer (npm run dev), never on the live site.
const examples: [Department, string][] = [
  ["guides", "Senior Safari Guide"], ["guides", "Safari Guide"], ["guides", "Safari Guide"], ["guides", "Mountain Guide"],
  ["planning", "Travel Consultant"], ["planning", "Sales Manager"], ["planning", "Reservations Manager"], ["planning", "Reservations Executive"],
  ["behind-the-scenes", "Operations, Arusha"], ["behind-the-scenes", "Marketing Manager"], ["behind-the-scenes", "Brand and Content Lead"],
];
export const teamPreview: TeamMember[] =
  teamMembers.length || process.env.NODE_ENV === "production"
    ? []
    : examples.map(([department, role], i) => ({
        slug: `example-${i + 1}`, name: "Name here", role, department, photo: "", order: i, since: null, languages: ["English", "Swahili", "…"],
        quote: "Example text: a favourite moment on safari, told in this person’s own words, kept short.",
      }));
