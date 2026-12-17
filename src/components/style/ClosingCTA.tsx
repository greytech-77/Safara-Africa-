import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";

type Btn = { label: string; href: string; className: string };

// Closing call to action for the travel-style pages: photo or plain background, two-line heading, one line,
// a primary button and WhatsApp, then "Other ways to travel" (links to the other five style pages).
export default function ClosingCTA({
  heading,
  line,
  eyebrow,
  image,
  primary,
  whatsapp,
  others,
  className = "",
  headingColor,
  italicClassName = "",
  textClassName = "text-stone",
  eyebrowClassName = "",
  othersClassName = "",
}: {
  heading: [string, string];
  line: string;
  eyebrow?: string;
  image?: string;
  primary: Btn;
  whatsapp: Omit<Btn, "href"> & { href: string | null };
  others?: { href: string; name: string }[];
  className?: string;
  headingColor?: string;
  italicClassName?: string;
  textClassName?: string;
  eyebrowClassName?: string;
  othersClassName?: string;
}) {
  return (
    <section aria-labelledby="closing-title" className={`relative isolate overflow-hidden px-[6%] py-[72px] text-center lg:py-[96px] ${className}`}>
      {image && (
        <>
          <Image src={image} alt="" fill sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-black/55" />
        </>
      )}
      {eyebrow && <p className={`mb-5 text-[13px] uppercase ${eyebrowClassName}`}>{eyebrow}</p>}
      <SectionHeading id="closing-title" title={heading[0]} italic={heading[1]} center light={!!image} color={headingColor} italicClassName={italicClassName} />
      <p className={`mx-auto mt-5 max-w-[560px] text-[17px] leading-[1.7] ${textClassName}`}>{line}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href={primary.href} className={primary.className}>{primary.label}</Link>
        {whatsapp.href && <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={whatsapp.className}>{whatsapp.label}</a>}
      </div>
      {others && others.length > 0 && (
        <nav aria-label="Other ways to travel" className={`mx-auto mt-12 max-w-[900px] border-t pt-8 ${othersClassName}`}>
          <p className="text-[13px] uppercase tracking-[0.12em]">Other ways to travel</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-7 gap-y-2">
            {others.map((o) => (
              <li key={o.href}><Link href={o.href} className="text-[15px] underline decoration-gold-light decoration-1 underline-offset-4 hover:decoration-2">{o.name}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </section>
  );
}
