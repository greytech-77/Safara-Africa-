import type { Metadata } from "next";
import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { arFontClasses } from "@/lib/fonts-ar";
import { site } from "@/content/site";

// Arabic root layout (/ar/...): <html lang="ar" dir="rtl">, Amiri and IBM Plex Sans Arabic (see src/lib/fonts-ar.ts).
export const metadata: Metadata = {
  metadataBase: new URL("https://www.safaraafrica.com"),
  title: { default: "سفارا أفريقيا", template: `%s – ${site.shortName}` },
  openGraph: { siteName: site.name },
};

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="ar" fontClasses={arFontClasses}>{children}</RootDocument>;
}
