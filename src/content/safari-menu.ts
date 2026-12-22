// The "Safaris" menu, read by the desktop dropdown (Header/MegaMenu) and the mobile site menu, so both always show
// the same items in the same order. Every link opens a travel-style page that lists its tours from the data
// (tripsForStyle in trip-cards.ts), or /tours. The experiences are on the home page (its Experiences section).
export type MenuLink = { label: string; href: string };
export type Menu = { label: string; links: MenuLink[] };

export const SAFARIS_MENU: Menu = {
  label: "Safaris",
  links: [
    { label: "Safari & Beach", href: "/travel-styles/safari-and-zanzibar" },
    { label: "Honeymoon Safaris", href: "/travel-styles/honeymoons" },
    { label: "Luxury Safaris", href: "/travel-styles/private-luxury" },
    { label: "Mid-range Safaris", href: "/travel-styles/mid-range" },
    { label: "All Safari Tours", href: "/tours" },
  ],
};
