import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      // Arabic has one page so far: the Arabic home sends visitors to it
      { source: "/ar", destination: "/ar/habibi-in-serengeti", permanent: false },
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
    ];
  },
};

export default nextConfig;
