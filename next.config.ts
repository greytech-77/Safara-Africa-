import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The itinerary PDF uses the built-in PDF fonts (Helvetica, Times). pdfkit loads them at run time, so the
  // build would leave them out of the server function and every PDF would fail on Vercel.
  outputFileTracingIncludes: {
    "/api/itinerary-pdf": ["./node_modules/pdfkit/js/standard-fonts/**"],
  },
  async redirects() {
    return [
      { source: "/itineraries", destination: "/tours", permanent: true },
      { source: "/itineraries/:slug", destination: "/tours/:slug", permanent: true },
      { source: "/accommodations", destination: "/lodges", permanent: true },
      { source: "/accommodations/:slug", destination: "/lodges/:slug", permanent: true },
      { source: "/parks/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/beaches/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/trekking/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/beaches", destination: "/destinations", permanent: true },
      { source: "/trekking", destination: "/destinations", permanent: true },
      { source: "/about/team", destination: "/about", permanent: true },
      { source: "/about/team/:slug", destination: "/about", permanent: true },
      { source: "/travel-styles/kilimanjaro-climbs", destination: "/destinations/kilimanjaro", permanent: true },
      // retired travel styles (Dec 2026 menu change). statusCode 301 on purpose: `permanent: true` sends a 308.
      { source: "/travel-styles/fly-in-safaris", destination: "/tours", statusCode: 301 },
      { source: "/travel-styles/group-safaris", destination: "/travel-styles/friends-and-small-groups", statusCode: 301 },
      // addresses from the old WordPress site, so links and search results still land somewhere useful
      { source: "/accommodation/:path*", destination: "/lodges", permanent: true },
      { source: "/our-team", destination: "/about", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/our-services", destination: "/travel-styles", permanent: true },
      { source: "/private-tour", destination: "/travel-styles/private-luxury", permanent: true },
      { source: "/luxury-hotel", destination: "/lodges", permanent: true },
      { source: "/private-island", destination: "/destinations/zanzibar", permanent: true },
      { source: "/private-vip-transfer", destination: "/contact", permanent: true },
      { source: "/pricing", destination: "/tours", permanent: true },
      ...["online-booking", "cart", "checkout", "my-account"].map((p) => ({ source: `/${p}`, destination: "/contact", permanent: true })),
      ...["blog", "category", "author"].map((p) => ({ source: `/${p}/:path*`, destination: "/journal", permanent: true })),
      ...["portfolio", "layouts"].map((p) => ({ source: `/${p}/:path*`, destination: "/tours", permanent: true })),
    ];
  },
};

export default nextConfig;
