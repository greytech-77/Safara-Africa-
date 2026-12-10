import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { navData } from "@/content/nav";
import { DIR, HTML_LANG, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";

// The <html> document shared by the root layout of each language: lang and dir are set here, once per language,
// so components never check the language themselves (they receive `locale` and read their text from src/i18n).
export default function RootDocument({ locale, fontClasses, children }: { locale: Locale; fontClasses: string; children: React.ReactNode }) {
  const t = UI[locale];
  return (
    <html lang={HTML_LANG[locale]} dir={DIR[locale]} className={fontClasses}>
      <body>
        <a href="#main" className="skip-link">{t.skip}</a>
        <Header nav={navData} locale={locale} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
