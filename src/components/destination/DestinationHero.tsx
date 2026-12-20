import Image from "next/image";

// Destination hero: full-bleed photo under an even dark overlay, the name in the handwriting font (the page’s h1)
// and a short italic description, both centred on the photo (like the country pages). The photo and the section menu under it fit the first screen.
export default function DestinationHero({
  image,
  alt,
  name,
  intro,
}: {
  image: string;
  alt: string;
  name: string;
  intro?: string;
}) {
  return (
    <section className="hero-h relative isolate flex flex-col justify-center overflow-hidden bg-ebony text-white">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-black/40" />
      <div className="px-[6%] py-10">
        <div className="mx-auto w-full max-w-[1240px] text-center">
          <h1 className="hero-script [text-shadow:0_1px_3px_rgba(0,0,0,0.5),0_2px_22px_rgba(0,0,0,0.55)]">{name}</h1>
          {intro && <p className="mx-auto mt-3 max-w-[640px] font-serif text-[21px] italic leading-[1.35] text-white/95 md:text-[26px]">{intro}</p>}
        </div>
      </div>
    </section>
  );
}
