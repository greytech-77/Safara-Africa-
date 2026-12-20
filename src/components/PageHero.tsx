import Image from "next/image";
import { img } from "@/content/site";

// center: text in the middle of the photo (both ways), with an even dark overlay.
// position: CSS object-position for the photo, e.g. "center 35%", to keep the subject in the crop.
// soft: a lighter overlay so the photo shows through. (The photo zoom and heading entrance come from Motion.tsx.)
export default function PageHero({ image, eyebrow, title, intro, tall = false, script = false, center = false, position, soft = false }: { image: string; eyebrow?: string; title: React.ReactNode; intro?: string; tall?: boolean; script?: boolean; center?: boolean; position?: string; soft?: boolean }) {
  return (
    <section className={`relative flex overflow-hidden ${center ? "items-center justify-center text-center" : "items-end"} ${tall ? "hero-h" : "min-h-[clamp(260px,42svh,380px)]"}`}>
      <Image src={image.startsWith("/") || image.startsWith("http") ? image : img(image)} alt="" fill priority quality={85} sizes="100vw" className="object-cover" style={position ? { objectPosition: position } : undefined} />
      <div className={`absolute inset-0 ${soft ? "bg-gradient-to-b from-black/30 via-black/20 to-black/45" : center ? "bg-black/50" : "bg-gradient-to-t from-black/75 via-black/35 to-black/35"}`} />
      <div className={`container-x relative text-white ${center ? "py-12" : "pb-10 pt-12 lg:pb-12"}`}>
        {eyebrow && <p className="eyebrow mb-4 !text-white">{eyebrow}</p>}
        <h1 className={`${script ? "hero-script [text-shadow:0_1px_3px_rgba(0,0,0,0.5),0_2px_22px_rgba(0,0,0,0.55)]" : "hero-title"} max-w-4xl ${center ? "mx-auto" : ""}`}>{title}</h1>
        {intro && <p className={`mt-4 max-w-2xl text-lg leading-8 text-white ${center ? "mx-auto" : ""}`}>{intro}</p>}
      </div>
    </section>
  );
}
