import Image from "next/image";

// Lodge page hero: full-width photo under a flat dark overlay, with a centred two-line headline:
// a script line (the homepage h1 font) and a serif line. Nothing else on the photo.
export default function LodgeHero({ image, alt, script, serif }: { image: string; alt: string; script: string; serif?: string }) {
  return (
    <header className="hero-h relative isolate flex items-center justify-center overflow-hidden bg-ink px-[6%] text-center text-linen">
      <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[rgba(43,38,32,0.38)]" />
      <h1 className="max-w-[1100px]">
        <span className="script block text-[clamp(52px,8.2vw,104px)] leading-[1.1]">{script}</span>
        {serif && <span className="mt-1 block font-serif text-[clamp(40px,6.6vw,84px)] font-medium leading-[1.05]">{serif}</span>}
      </h1>
    </header>
  );
}
