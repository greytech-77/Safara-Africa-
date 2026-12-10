import type { Metadata } from "next";
import { languageAlternates, localePath, type Locale } from "@/i18n/config";
import { HABIBI } from "@/content/habibi";

// Title, description, hreflang (en, ar, x-default → English) and Open Graph for each language.
export function habibiMetadata(locale: Locale): Metadata {
  const path = "/habibi-in-serengeti";
  const alt = languageAlternates(path);
  return {
    title: { absolute: HABIBI.meta.title[locale] },
    description: HABIBI.meta.description[locale],
    alternates: { ...alt, canonical: localePath(locale, path) },
    openGraph: {
      title: HABIBI.meta.title[locale],
      description: HABIBI.meta.description[locale],
      url: localePath(locale, path),
      locale: locale === "ar" ? "ar_AE" : "en_GB",
      alternateLocale: locale === "ar" ? ["en_GB"] : ["ar_AE"],
      type: "website",
    },
  };
}
