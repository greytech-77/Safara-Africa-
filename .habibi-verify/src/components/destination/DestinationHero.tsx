import Image from "next/image";

// Destination hero: full-bleed photo, dark fade at the bottom, the name in the script font (the page's h1)
// and a short italic description. 88% of the screen height, as the previous destination hero.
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
    <section className="relative isolate h-[88vh] min-h-[520px] overflow-hidden bg-ebony text-white">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.25)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 px-[6%] pb-12 md:pb-16">
        <div className="mx-auto max-w-[1240px]">
          <h1 className="script pb-[0.12em] text-[72px] leading-[1.15] [text-shadow:0_2px_18px_rgba(0,0,0,0.3)] [text-wrap:balance] md:text-[clamp(90px,12vw,170px)] md:leading-[1.05]">{name}</h1>
          {intro && <p className="mt-3 max-w-[640px] font-serif text-[22px] italic leading-[1.35] text-white/95 md:text-[30px]">{intro}</p>}
        </div>
      </div>
    </section>
  );
}
