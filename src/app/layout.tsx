import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import TripCardInView from "@/components/TripCardInView";
import Script from "next/script";
import { img, site } from "@/content/site";
import { SITE_URL } from "@/lib/seo";
import { navData } from "@/content/nav";

// Headings: Cormorant Garamond. Body and UI: Jost. Script accent: High Empathy (Pinyon Script as fallback).
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display" });
const sans = Jost({ subsets: ["latin"], variable: "--font-body" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-pinyon" });
// High Empathy by Khurasan (free for commercial use): the handwritten script used across the site.
const hand = localFont({ src: "../fonts/high-empathy/HighEmpathy.ttf", weight: "400", display: "swap", variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${site.shortName} - ${site.tagline}`, template: `%s - ${site.shortName}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, images: [{ url: img("1580145575237-75fec2a0320b"), alt: "Safari in Tanzania" }] },
  twitter: { card: "summary_large_image" },
};

// cover: the phone bottom bar can sit over the iPhone home bar area and pad itself with env(safe-area-inset-bottom)
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${pinyon.variable} ${hand.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header nav={navData} />
        {/* 101px = the fixed header: every page starts under it, so no photo or title is hidden */}
        <main id="main" tabIndex={-1} className="pt-[101px] outline-none"><Motion>{children}</Motion></main>
        <TripCardInView />
        <Footer />
        {/* Cookie-free visitor counts. Off until NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. */}
        {plausible && <Script src="https://plausible.io/js/script.js" data-domain={plausible} strategy="afterInteractive" />}
      </body>
    </html>
  );
}
