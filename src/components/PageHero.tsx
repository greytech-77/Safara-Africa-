import Image from "next/image";
import { img } from "@/content/site";

export default function PageHero({ image, eyebrow, title, intro, tall = false }: { image: string; eyebrow?: string; title: React.ReactNode; intro?: string; tall?: boolean }) {
  return (
    <section className={`relative flex items-end overflow-hidden ${tall ? "min-h-[88vh]" : "min-h-[62vh]"}`}>
      <Image src={image.startsWith("/") || image.startsWith("http") ? image : img(image)} alt="" fill priority quality={85} sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-black/25" />
      <div className="container-x relative pb-16 pt-40 text-white lg:pb-20">
        {eyebrow && <p className="eyebrow mb-4 !text-white/85">{eyebrow}</p>}
        <h1 className="h-display max-w-4xl text-5xl sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/85">{intro}</p>}
      </div>
    </section>
  );
}
