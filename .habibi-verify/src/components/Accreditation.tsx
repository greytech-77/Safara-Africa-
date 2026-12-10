import Image from "next/image";

// Partner and membership logos, shown as white icons (CSS filter) in the footer row beside the payment methods. Add a website for any body that has no `href` yet.
const bodies: { name: string; logo: string; width: number; height: number; href?: string }[] = [
  { name: "African Travel and Tourism Association (ATTA)", logo: "/images/partners/atta.webp", width: 320, height: 200, href: "https://www.atta.travel" },
  { name: "AMREF Flying Doctors", logo: "/images/partners/amref.webp", width: 376, height: 200, href: "https://www.flydoc.org" },
  { name: "Tanzania Wildlife Media Association (TAWIMA)", logo: "/images/partners/tawima.webp", width: 148, height: 200 },
  { name: "Black Earth", logo: "/images/partners/black-earth.webp", width: 152, height: 200 },
  { name: "Tanzania Association of Tour Operators (TATO)", logo: "/images/partners/tato.webp", width: 210, height: 200, href: "https://www.tatotz.org" },
];

export default function Accreditation({ title = "Members of" }: { title?: string }) {
  return (
    <section aria-labelledby="trust-title" className="trust">
      <h2 id="trust-title" className="ftr__label trust__title">{title}</h2>
      <ul className="trust__logos">
      {bodies.map((b) => {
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
