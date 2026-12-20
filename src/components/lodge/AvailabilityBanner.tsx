import Image from "next/image";
import Link from "next/link";

const squareBtn = "inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-medium uppercase tracking-[0.2em] transition-colors duration-[250ms]";

// Closing banner on a lodge page: full-width photo under a flat dark overlay, "Stay at <name> / on your safari",
// one line and a button to the enquiry form with the lodge preselected.
export default function AvailabilityBanner({ name, image, alt, href }: { name: string; image: string; alt: string; href: string }) {
  return (
    <section id="ask" aria-labelledby="ask-title" className="relative isolate flex min-h-[520px] items-center justify-center overflow-hidden bg-ink px-[6%] py-20 text-center text-linen">
      <Image src={image} alt={alt} fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(43,38,32,0.45)]" />
      <div className="max-w-[800px]">
        <h2 id="ask-title">
          <span className="script block text-[clamp(44px,6vw,76px)] leading-[1.15]">Stay at {name}</span>
          <span className="mt-1 block font-serif text-[32px] font-medium leading-[1.15] md:text-[40px]">on your safari</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[520px] text-[16px] leading-[1.7]">We will check availability for your dates and build it into your journey.</p>
        <Link href={href} className={`${squareBtn} mt-9 bg-linen text-espresso hover:bg-ink hover:text-linen`}>Ask about availability</Link>
      </div>
    </section>
  );
}
