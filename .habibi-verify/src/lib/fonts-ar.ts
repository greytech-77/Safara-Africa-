// Arabic pages: Amiri (headings, 400/700) and IBM Plex Sans Arabic (body, 300/400/500), preloaded.
import { Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import { baseFontClasses } from "./fonts";

const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], display: "swap", variable: "--font-amiri" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["300", "400", "500"], display: "swap", variable: "--font-plex-arabic" });

export const arFontClasses = `${baseFontClasses} ${amiri.variable} ${plexArabic.variable}`;
