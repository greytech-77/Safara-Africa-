import Link from "next/link";
import Image from "next/image";
import { publish, site } from "@/content/site";
import { waLink } from "@/lib/whatsapp";
import Newsletter from "./Newsletter";
import FooterLink from "./FooterLink";

const icon = (size: number) => ({ width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true });

export const WhatsAppIcon = ({ size = 17 }: { size?: number }) => (
  <svg {...icon(size)}>
    <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.6c.2-.5.6-.6.9-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c-.1.2-.1.4 0 .6.6 1 1.4 1.8 2.4 2.4.2.1.4.1.6 0l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.7-.6.9-.6.3-1.5.4-2.9-.2a9.4 9.4 0 0 1-4.3-4.3c-.6-1.4-.5-2.3-.2-2.9z" fill="currentColor" stroke="none" />
  </svg>
);
const InstagramIcon = () => <svg {...icon(20)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></svg>;
const FacebookIcon = () => <svg {...icon(20)}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5h2.7l.6-3.5h-3.3V7.2c0-.6.4-.9 1-.9H15z" /></svg>;

// Icons always show. Each becomes a link once its address is filled in src/content/site.ts (WhatsApp: site.whatsapp);
// until then it is a plain icon, not a link.
const socials = [
  { label: "Safara Africa on Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Safara Africa on Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Chat with Safara Africa on WhatsApp", href: waLink(), Icon: () => <WhatsAppIcon size={20} /> },
];

type L = { label: string; href: string };
const left: L[] = [
  { label: "Safaris", href: "/tours" },
  { label: "Experiences", href: "/experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "Camps & lodges", href: "/lodges" },
];
const right: L[] = [
  { label: "Our story", href: "/about" },
  ...(publish.team ? [{ label: "Team", href: "/team" }] : []),
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];


const LinkList = ({ label, links }: { label: string; links: L[] }) => (
  <nav aria-label={label}>
    <ul className="ftr__links">
      {links.map((l) => <li key={l.href}><FooterLink href={l.href} className="ftr__link">{l.label}</FooterLink></li>)}
    </ul>
  </nav>
);

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="ftr__inner">
        {/* 1. logo between two hairlines */}
        <div className="ftr__brand">
          <span aria-hidden className="ftr__rule" />
          <Link href="/" aria-label={`${site.name} home`} className="ftr__logo">
            <Image src="/brand/logo-wildebeest-white.png" alt="" width={1461} height={348} sizes="260px" />
          </Link>
          <span aria-hidden className="ftr__rule" />
        </div>

        {/* 2. links | socials + newsletter | links */}
        <div className="ftr__nav">
          <div className="ftr__col ftr__col--left"><LinkList label="Explore" links={left} /></div>
          <div className="ftr__centre">
            <ul className="ftr__social" aria-label="Social media">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  {href
                    ? <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer"><Icon /></a>
                    : <span role="img" aria-label={label}><Icon /></span>}
                </li>
              ))}
            </ul>
            <span aria-hidden className="ftr__vrule" />
            <h2 id="ftr-news" className="ftr__heading">Travel notes</h2>
            <Newsletter />
          </div>
          <div className="ftr__col ftr__col--right"><LinkList label="About" links={right} /></div>
        </div>

        {/* legal line */}
        <p className="ftr__legal">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="ftr__legal-links">
            <span aria-hidden className="ftr__dot">·</span>
            <FooterLink href="/privacy" className="ftr__link">Privacy</FooterLink>
            <span aria-hidden className="ftr__dot">·</span>
            <FooterLink href="/terms" className="ftr__link">Booking terms</FooterLink>
          </span>
        </p>
      </div>
    </footer>
  );
}
