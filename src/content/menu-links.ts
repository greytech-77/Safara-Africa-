// Main menu links without a dropdown, in order. They come after the two dropdowns
// (Safaris, Destinations), which are filled from src/content/nav.ts.
import { publish } from "./site";

export const MENU_LINKS: { label: string; href: string; desktop?: boolean }[] = [
  { label: "Kilimanjaro", href: "/destinations/kilimanjaro" },
  { label: "Zanzibar", href: "/destinations/zanzibar" },
  { label: "Camps & lodges", href: "/lodges" },
  // in the mobile menu and the footer only, to give the logo room in the desktop header
  { label: "Journal", href: "/journal", desktop: false },
  // the About page ("Our story") is linked from the home page and the footer
  publish.team ? { label: "Team", href: "/team" } : { label: "Our story", href: "/about" },
];
