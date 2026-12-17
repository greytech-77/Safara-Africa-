import Image from "next/image";
import { site } from "@/content/site";

// Membership logos, shown as white icons in the footer. Only the bodies listed in site.memberships appear:
// showing a logo you are not entitled to is a false claim, so add one when you hold the certificate.
const bodies: { id: string; name: string; logo: string; width: number; height: number; href?: string }[] = [
  { id: "atta", name: "African Travel and Tourism Association (ATTA)", logo: "/images/partners/atta.webp", width: 320, height: 200, href: "https://www.atta.travel" },
  { id: "amref", name: "AMREF Flying Doctors", logo: "/images/partners/amref.webp", width: 376, height: 200, href: "https://www.flydoc.org" },
  { id: "tawima", name: "Tanzania Wildlife Media Association (TAWIMA)", logo: "/images/partners/tawima.webp", width: 148, height: 200 },
  { id: "black-earth", name: "Black Earth", logo: "/images/partners/black-earth.webp", width: 152, height: 200 },
  { id: "tato", name: "Tanzania Association of Tour Operators (TATO)", logo: "/images/partners/tato.webp", width: 210, height: 200, href: "https://www.tatotz.org" },
];

export default function Accreditation() {
  const mine = bodies.filter((b) => site.memberships.some((m) => m.id === b.id));
  if (!mine.length) return null;
  return (
    <section aria-labelledby="trust-title" className="trust">
      <h2 id="trust-title" className="ftr__label trust__title">Members of</h2>
      <ul className="trust__logos">
      {mine.map((b) => {
        const img = <Image src={b.logo} alt={`${b.name} logo`} width={b.width} height={b.height} unoptimized className="trust__logo" />;
        return (
          <li key={b.name}>
            {b.href ? <a href={b.href} target="_blank" rel="noopener noreferrer" className="trust__link">{img}</a> : <span className="trust__link">{img}</span>}
          </li>
        );
      })}
      </ul>
    </section>
  );
}
