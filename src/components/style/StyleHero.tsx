import Image from "next/image";
import Link from "next/link";

// Shared hero for the travel-style pages (all except private luxury): full-bleed photo, everything centred and
// sitting low, a two-line title (second line italic), one line underneath and two buttons.
export default function StyleHero({
  image,
  alt,
  title,
  italic,
  line,
  primary,
  secondary,
  position = "object-center",
}: {
  image: string;
  alt: string;
  title: string;
  italic: string;
  line: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  position?: string; // object-position class for the photo
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col items-center justify-end overflow-hidden bg-ebony pb-[56px] pt-[130px] text-center text-white md:h-[780px] md:max-h-[100svh] md:min-h-[620px] md:pb-[64px]">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className={`-z-20 object-cover ${position}`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.6)_100%)]" />
      <div className="mx-auto w-full max-w-[1240px] px-[6%] xl:px-0">
        <h1 className="font-serif text-[clamp(60px,7.5vw,112px)] font-medium leading-[0.98] [text-shadow:0_2px_18px_rgba(0,0,0,0.25)]">
          <span className="block">{title}</span>
          <span className="block font-normal italic">{italic}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[620px] font-serif text-[24px] italic leading-[1.35] text-white/95 md:text-[28px]">{line}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={primary.href} className="btn-light">{primary.label}</Link>
          <a href={secondary.href} className="btn border border-white/80 text-white hover:bg-white hover:text-ink">{secondary.label}</a>
        </div>
      </div>
    </section>
  );
}
