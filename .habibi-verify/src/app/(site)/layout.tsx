import type { Metadata } from "next";
import "../globals.css";
import RootDocument from "@/components/RootDocument";
import { enFontClasses } from "@/lib/fonts";
import { site } from "@/content/site";

// English root layout. Headings: Cormorant Garamond. Body and UI: Jost. Script accent: High Empathy (see src/lib/fonts.ts).
export const metadata: Metadata = {
  metadataBase: new URL("https://www.safaraafrica.com"),
  title: { default: `${site.shortName} – ${site.tagline}`, template: `%s – ${site.shortName}` },
  description: site.description,
  openGraph: { title: site.name, description: site.description, images: ["/brand/logo-navy.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en" fontClasses={enFontClasses}>{children}</RootDocument>;
}
