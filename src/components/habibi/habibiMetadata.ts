import type { Metadata } from "next";
import { localePath, type Locale } from "@/i18n/config";
import { HABIBI } from "@/content/habibi";

// Title, description, canonical and Open Graph. No hreflang yet: the Arabic page is not live
// (when it is, add alternates.languages { en, ar, "x-default" } via languageAlternates from @/i18n/config).
export function habibiMetadata(locale: Locale): Metadata {
  const path = "/habibi-in-serengeti";
  return {
    title: { absolute: HABIBI.meta.title[locale] },
    description: HABIBI.meta.description[locale],
    alternates: { canonical: localePath(locale, path) },
    openGraph: {
      title: HABIBI.meta.title[locale],
      description: HABIBI.meta.description[locale],
      url: localePath(locale, path),
      locale: locale === "ar" ? "ar_AE" : "en_GB",
      type: "website",
    },
  };
}
