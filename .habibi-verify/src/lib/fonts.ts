// Fonts loaded with next/font (self-hosted, subset, no layout shift).
// English: Cormorant Garamond (headings), Jost (body), High Empathy (handwritten script), Pinyon Script (script fallback),
// plus Amiri, not preloaded, for the few Arabic words the English site shows (the Habibi mark).
// The Arabic fonts are in fonts-ar.ts, so the English site never preloads them.
import { Amiri, Cormorant_Garamond, Jost, Pinyon_Script } from "next/font/google";
import localFont from "next/font/local";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-display" });
const sans = Jost({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-body" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", display: "swap", variable: "--font-pinyon" });
// High Empathy by Khurasan (free for commercial use): the handwritten script used across the site.
const hand = localFont({ src: "../fonts/high-empathy/HighEmpathy.ttf", weight: "400", display: "swap", variable: "--font-hand" });
const amiriLight = Amiri({ subsets: ["arabic"], weight: ["400", "700"], display: "swap", preload: false, variable: "--font-amiri" });

// shared by both languages
export const baseFontClasses = [serif, sans, pinyon, hand].map((f) => f.variable).join(" ");
// English pages
export const enFontClasses = `${baseFontClasses} ${amiriLight.variable}`;
