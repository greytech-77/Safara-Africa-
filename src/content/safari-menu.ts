// The "Safaris" menu: one list, read by the desktop dropdown (Header/MegaMenu), the mobile site menu and the footer,
// so all three always show the same items in the same order. The travel styles come from src/content/styles.ts.
import { travelStyles } from "./styles";

export type MenuLink = { label: string; href: string };

export const SAFARI_MENU: MenuLink[] = [
  { label: "All safaris and prices", href: "/tours" },
  ...travelStyles.map((s) => ({ label: s.name, href: `/travel-styles/${s.slug}` })),
];
