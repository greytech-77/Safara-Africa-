import type { Metadata } from "next";
import { Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/content/site";
import { navData } from "@/content/nav";

// Headings: Cormorant Garamond. Body and UI: Jost. Script accent: High Empathy (Pinyon Script as fallback).
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-pinyon" });
// High Empathy by Khurasan (free for commercial use): the handwritten script used across the site.
const hand = localFont({ src: "../fonts/high-empathy/HighEmpathy.ttf", weight: "400", display: "swap", variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.safaraafrica.com"),
  title: { default: `${site.shortName} – ${site.tagline}`, template: `%s – ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, images: ["/brand/logo-navy.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${pinyon.variable} ${hand.variable}`}>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <Header nav={navData} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
