// Team members shown on the home page ("Meet the team") and on /team.
// PLACEHOLDERS: replace names, roles and details, and add a portrait for each at public/images/team/<slug>.jpg (3:4).
import fs from "node:fs";
import path from "node:path";

export type TeamMember = {
  name: string;
  slug: string;
  role: string;
  // optional one-liner, e.g. "18 years guiding · Swahili, English, German"
  detail?: string;
  photo: string;
  alt: string;
};

const people: Omit<TeamMember, "slug" | "photo" | "alt">[] = [
  { name: "Team member 1", role: "Safari guide" },
  { name: "Team member 2", role: "Safari guide" },
  { name: "Team member 3", role: "Travel consultant" },
  { name: "Team member 4", role: "Operations, Arusha" },
];

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const teamMembers: TeamMember[] = people.map((p) => {
  const slug = slugify(p.name);
  return { ...p, slug, photo: `/images/team/${slug}.jpg`, alt: `${p.name}, ${p.role} at Safara Africa Expeditions` };
});

// true when the portrait file exists in public/ (otherwise a cream placeholder is shown)
export const hasPhoto = (m: TeamMember) => fs.existsSync(path.join(process.cwd(), "public", m.photo));
