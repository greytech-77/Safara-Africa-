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
    <section className="relative isolate hero-h flex flex-col items-center justify-end overflow-hidden bg-ebony pb-[48px] pt-10 text-center text-white [@media(max-height:560px)]:justify-center [@media(max-height:560px)]:py-5">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className={`-z-20 object-cover ${position}`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.4)_0%,rgba(0,0,0,0.3)_45%,rgba(0,0,0,0.6)_100%)]" />
      {/* short screens: the title runs on one line and the spacing tightens, so the buttons stay in view */}
      <div className="mx-auto w-full max-w-[1240px] px-[6%] xl:px-0">
        <h1 className="hero-title [text-shadow:0_2px_18px_rgba(0,0,0,0.25)] [@media(max-height:560px)]:text-[34px]">
          <span className="block [@media(max-height:560px)]:inline">{title}</span>{" "}
          <span className="block font-normal italic [@media(max-height:560px)]:inline">{italic}</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[620px] font-serif text-[21px] italic leading-[1.35] text-white/95 md:text-[26px] [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:text-[19px]">{line}</p>
        <div className="mt-7 [@media(max-height:560px)]:mt-4 flex flex-wrap justify-center gap-3">
          <Link href={primary.href} className="btn-light">{primary.label}</Link>
          <a href={secondary.href} className="btn border border-white/80 text-white hover:bg-white hover:text-ink">{secondary.label}</a>
        </div>
      </div>
    </section>
  );
}
