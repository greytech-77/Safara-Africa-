// The "Safaris" menu, read by the desktop dropdown (Header/MegaMenu) and the mobile site menu, so both always show
// the same items in the same order: "All safaris and prices", then three groups.
// Each link goes to an existing page: a travel-style page where one fits, else /tours with that filter set.
export type MenuLink = { label: string; href: string };
export type MenuGroup = { title: string; links: MenuLink[] };
export type SafariMenu = { all: MenuLink; groups: MenuGroup[] };

export const SAFARI_MENU: SafariMenu = {
  all: { label: "All safaris and prices", href: "/tours" },
  groups: [
    {
      title: "By trip",
      links: [
        { label: "Wildlife", href: "/travel-styles/classic-safari" },
        { label: "Great Migration", href: "/travel-styles/great-migration" },
        { label: "Safari & Beach", href: "/travel-styles/safari-and-zanzibar" },
        { label: "Gorillas & Primates", href: "/travel-styles/gorillas-and-primates" },
        { label: "Kilimanjaro & Treks", href: "/tours?type=treks" },
        { label: "Beach", href: "/tours?type=beach" },
      ],
    },
    {
      title: "By comfort",
      links: [
        { label: "Mid-range", href: "/travel-styles/mid-range" },
        { label: "Luxury", href: "/travel-styles/private-luxury" },
      ],
    },
    {
      title: "Travelling as",
      links: [
        { label: "Honeymoon & Couples", href: "/travel-styles/honeymoons" },
        { label: "Family", href: "/travel-styles/family-safaris" },
        { label: "Friends & Groups", href: "/travel-styles/friends-and-small-groups" },
      ],
    },
  ],
};
