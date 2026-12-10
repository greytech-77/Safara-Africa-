"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const ALT = "Safari vehicle driving along a dirt track through golden savanna plains at sunrise";

// Full-width video hero, 800px tall (never taller than the screen). The poster renders on the server and is the
// LCP element; the video is added after hydration and fades in once it can play. Reduced motion or data-saver: poster only.
export default function HomeHero({ poster, next }: { poster: string; next: string }) {
  const [src, setSrc] = useState<null | "desktop" | "mobile">(null);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduced || saveData) return;
    setSrc(window.matchMedia("(min-width: 768px)").matches ? "desktop" : "mobile");
  }, []);

  const down = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(next)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section aria-label="Welcome" className="hero relative h-[800px] max-h-[100svh] min-h-[560px] overflow-hidden bg-ebony text-white">
      <Image src={poster} alt={ALT} fill priority quality={85} sizes="100vw" className="object-cover" />

      {src && (
        <video
          ref={video}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[600ms] ${playing ? "opacity-100" : "opacity-0"}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden // the poster image under it carries the alt text
          onCanPlay={() => { setPlaying(true); video.current?.play().catch(() => {}); }}
        >
          {/* web copies of public/videos/0519.mp4: 1600px for tablets and desktops, 540p for phones */}
          <source src={src === "desktop" ? "/videos/hero-safari.mp4" : "/videos/hero-safari-mobile.mp4"} type="video/mp4" />
        </video>
      )}

      {/* about 35% black so the white text reads on every frame */}
      <div aria-hidden className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-[101px] text-center [text-shadow:0_2px_14px_rgba(0,0,0,0.3)]">
        {/* One line: KARIBU in serif capitals, "Africa" in High Empathy (drawn larger, as the script runs small) */}
        <h1 className="hero-in whitespace-nowrap font-serif text-[clamp(30px,10vw,112px)] font-normal leading-[1]">
          <span className="uppercase tracking-[0.14em]">Karibu</span>{" "}
          <span className="ml-[0.1em] inline-block align-baseline script text-[1.45em] leading-[0.8]">Africa</span>
          <span className="sr-only"> – Private safaris in Tanzania</span>
        </h1>
        <p className="hero-in mt-6 max-w-[900px] font-serif text-[24px] italic leading-[1.3] sm:text-[32px] [animation-delay:150ms]">
          Where the story rewilds, and wonder begins again
        </p>
      </div>

      <button
        type="button"
        onClick={down}
        aria-label="Scroll to the next section"
        className="absolute bottom-8 left-1/2 grid size-12 -translate-x-1/2 place-items-center text-white/90 transition-colors hover:text-white"
      >
        <ChevronDown size={30} strokeWidth={1} aria-hidden className="hero-nudge" />
      </button>
    </section>
  );
}
