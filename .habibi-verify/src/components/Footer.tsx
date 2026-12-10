import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Landmark, CreditCard, Star } from "lucide-react";
import { site } from "@/content/site";
import { travelStyles } from "@/content/styles";
import Newsletter from "./Newsletter";
import FooterLink from "./FooterLink";
import Accreditation from "./Accreditation";
import { localePath, type Locale } from "@/i18n/config";
import { UI } from "@/i18n/ui";

const icon = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const WhatsAppIcon = () => (
  <svg {...icon} width={17} height={17}>
    <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.7-.6.9-.6.3-1.5.4-2.9-.2a9.4 9.4 0 0 1-4.3-4.3c-.6-1.4-.5-2.3-.2-2.9z" fill="currentColor" stroke="none" />
  </svg>
);
const FacebookIcon = () => <svg {...icon}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5h2.7l.6-3.5h-3.3V7.2c0-.6.4-.9 1-.9H15z" /></svg>;
const InstagramIcon = () => <svg {...icon}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>;
const TripadvisorIcon = () => <svg {...icon}><circle cx="7" cy="13.5" r="3.6" /><circle cx="17" cy="13.5" r="3.6" /><circle cx="7" cy="13.5" r="1" fill="currentColor" /><circle cx="17" cy="13.5" r="1" fill="currentColor" /><path d="M2.5 9.5C5 7.8 8.3 7 12 7s7 .8 9.5 2.5M10.5 15.5 12 18l1.5-2.5" /></svg>;

const socials = [
  { label: "Safara Africa on Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Safara Africa on Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Safara Africa reviews on Tripadvisor", href: site.social.tripadvisor, Icon: TripadvisorIcon },
  { label: "Chat with Safara Africa on WhatsApp", href: `https://wa.me/${site.whatsapp}`, Icon: WhatsAppIcon },
];

const company = ["/about", "/journal", "/destinations", "/lodges", "/faqs", "/contact"];

// Text comes from src/i18n/ui.ts; links point to the English pages until those pages are translated.
export default function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = UI[locale].footer;
  return (
    <footer className="ftr">
      <div className="ftr__inner">
        {/* TOP: brand + three link columns */}
        <div className="ftr__top">
          <div className="ftr__brand">
            <Link href={localePath(locale, "/")} className="ftr__home" aria-label={UI[locale].homeAria}>
              <Image src="/brand/logo-white.png" alt={site.name} width={871} height={278} sizes="240px" className="ftr__logo" />
            </Link>
            <p className="ftr__about">{t.about}</p>
            <ul className="ftr__social">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}><a href={href} aria-label={label} className="ftr__icon" target="_blank" rel="noopener noreferrer"><Icon /></a></li>
              ))}
            </ul>
            <div className="ftr__news">
              <p className="ftr__label">{t.newsletter}</p>
              <Newsletter labels={{ placeholder: t.emailPlaceholder, signUp: t.signUp, thanks: t.thanks }} />
            </div>
          </div>

          <nav aria-label={t.travelStyles} className="ftr__col">
            <h2 className="ftr__heading">{t.travelStyles}</h2>
            <ul className="ftr__links">
              {travelStyles.map((s) => <li key={s.slug}><Link href={`/travel-styles/${s.slug}`}>{t.styles[s.slug] ?? s.name}</Link></li>)}
              <li><Link href="/tours">{t.allJourneys}</Link></li>
            </ul>
          </nav>

          <nav aria-label={t.company} className="ftr__col">
            <h2 className="ftr__heading">{t.company}</h2>
            <ul className="ftr__links">
              {company.map((href) => <li key={href}><FooterLink href={href}>{t.companyLinks[href]}</FooterLink></li>)}
            </ul>
          </nav>

          <div className="ftr__col">
            <h2 className="ftr__heading">{t.contact}</h2>
            <address className="ftr__contact">
              <a href={`https://wa.me/${site.whatsapp}`}><WhatsAppIcon /><span dir="ltr">{site.phone}</span></a>
              <a href={`mailto:${site.email}`}><Mail size={16} aria-hidden /><span dir="ltr">{site.email}</span></a>
              <p><MapPin size={16} aria-hidden />{site.address.join(", ")}</p>
            </address>
            <Link href="/contact" className="ftr__cta">{t.companyLinks["/contact"]}</Link>
            <p className="ftr__licence">{t.licence}</p>
            <a href={site.social.tripadvisor} className="ftr__pill" target="_blank" rel="noopener noreferrer"><Star size={16} aria-hidden />{t.reviews}</a>
          </div>
        </div>

        {/* MEMBERSHIPS (logo icons) row, then PAYMENTS row, each centred */}
        <div className="ftr__pay">
          <Accreditation title={t.membersOf} />
          <div className="ftr__pay-list">
            <span className="ftr__label">{t.weAccept}</span>
            <ul className="ftr__chips">
              <li className="ftr__chip" title="Visa"><span className="sr-only">Visa</span><span aria-hidden className="text-[11px] font-extrabold italic tracking-tight text-[#1a1f71]">VISA</span></li>
              <li className="ftr__chip" title="Mastercard">
                <span className="sr-only">Mastercard</span>
                <svg aria-hidden viewBox="0 0 30 18" width="26" height="16"><circle cx="11" cy="9" r="7" fill="#eb001b" /><circle cx="19" cy="9" r="7" fill="#f79e1b" fillOpacity=".9" /></svg>
              </li>
              <li className="ftr__chip" title="American Express"><span className="sr-only">American Express</span><span aria-hidden className="rounded-[2px] bg-[#2e77bc] px-1 text-[8px] font-extrabold leading-[14px] text-white">AMEX</span></li>
              <li className="ftr__chip ftr__chip--wide"><CreditCard size={13} aria-hidden />Pesapal</li>
              <li className="ftr__chip ftr__chip--wide"><Landmark size={13} aria-hidden />{t.bankTransfer}</li>
            </ul>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="ftr__bottom">
          <p>© {new Date().getFullYear()} <span dir="ltr">{site.name}</span>. {t.rights}</p>
          <ul className="ftr__legal">
            <li><Link href="/terms">{t.terms}</Link></li>
            <li><Link href="/privacy">{t.privacy}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
