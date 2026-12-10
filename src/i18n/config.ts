// Languages of the site. English is the default and has no URL prefix; Arabic pages live under /ar.
// Only pages listed in TRANSLATED have an Arabic version so far; the language switch appears on those only.
export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const DIR: Record<Locale, "ltr" | "rtl"> = { en: "ltr", ar: "rtl" };
export const HTML_LANG: Record<Locale, string> = { en: "en", ar: "ar" };

// English paths that also exist in Arabic (as /ar + path)
export const TRANSLATED = ["/habibi-in-serengeti"] as const;

// "/habibi-in-serengeti" -> "/ar/habibi-in-serengeti" for Arabic; unchanged for English
export const localePath = (locale: Locale, path: string) => (locale === DEFAULT_LOCALE ? path : `/${locale}${path === "/" ? "" : path}`);

// Strip the locale prefix: "/ar/habibi-in-serengeti" -> "/habibi-in-serengeti"
export const basePath = (pathname: string) => pathname.replace(/^\/ar(?=\/|$)/, "") || "/";

// The same page in the other language, or null when it has not been translated
export const alternatePath = (pathname: string, to: Locale) => {
  const base = basePath(pathname);
  if (to === DEFAULT_LOCALE) return base;
  return (TRANSLATED as readonly string[]).includes(base) ? localePath(to, base) : null;
};

// hreflang alternates for a translated page, for generateMetadata
export const languageAlternates = (path: string) => ({
  canonical: path,
  languages: { en: path, ar: localePath("ar", path), "x-default": path },
});
