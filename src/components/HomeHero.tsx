"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const ALT = "Safari vehicle driving along a dirt track through golden savanna plains at sunrise";

// Video hero that fills the whole screen under the header. The poster renders on the server and is the
// LCP element; the video is added after hydration and fades in once it can play. Reduced motion, data-saver or a slow connection: poster only.
export default function HomeHero({ poster }: { poster: string }) {
  const [src, setSrc] = useState<null | "desktop" | "mobile">(null);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const slow = /2g|3g/.test((navigator as Navigator & { connection?: { effectiveType?: string } }).connection?.effectiveType ?? "");
    if (reduced || saveData || slow) return;
    // wait until the page has finished loading, so the video never competes with the text and photos
    // Pick the copy by the pixels the screen really draws, not by its width. Both copies are 16:9, so on a tall
    // phone the video is scaled to the hero's height: a 390x740 phone at 3x needs ~1500 video rows, and the
    // 540p copy would be blown up 3-4x and look soft. Only small, low-density screens get the 540p copy.
    const start = () => {
      const r = hero.current?.getBoundingClientRect() ?? { width: innerWidth, height: innerHeight };
      const rows = Math.max(r.height, (r.width * 9) / 16) * Math.min(window.devicePixelRatio || 1, 2);
      setSrc(rows > 640 ? "desktop" : "mobile");
    };
    if (document.readyState === "complete") { start(); return; }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    // Short screens (a phone turned sideways): the hero shrinks to the space under the header and the text
    // gets smaller, so the title and both buttons stay on the first screen.
    <section ref={hero} aria-label="Welcome" className="hero relative h-[calc(100svh-101px)] min-h-[440px] overflow-hidden bg-ebony text-white [@media(max-height:560px)]:min-h-[260px]">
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
          {/* web copies of public/videos/0519.mp4: 1600px for desktops, 540p (2 MB) for phones and tablets */}
          <source src={src === "desktop" ? "/videos/hero-safari.mp4" : "/videos/hero-safari-mobile.mp4"} type="video/mp4" />
        </video>
      )}

      {/* about 40% black so the white text reads on every frame */}
      <div aria-hidden className="absolute inset-0 bg-black/40" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-5 pt-[49px] text-center lg:pt-[109px] [text-shadow:0_2px_14px_rgba(0,0,0,0.3)] [@media(max-height:560px)]:pt-0">
        <h1 className="hero-in script text-balance text-[clamp(40px,11vw,92px)] leading-[1.05] sm:text-[clamp(46px,6.2vw,92px)] [@media(max-height:560px)]:text-[40px]">African Private Safaris</h1>
        <p className="hero-in mt-5 max-w-[1100px] text-balance font-serif text-[clamp(22px,6.4vw,50px)] font-medium leading-[1.2] sm:text-[clamp(26px,3.5vw,50px)] [animation-delay:150ms] [@media(max-height:560px)]:mt-2 [@media(max-height:560px)]:text-[22px]">
          Curated safaris to iconic destinations in the wilderness.
        </p>
        <div className="hero-in mt-8 [@media(max-height:560px)]:mt-4 flex flex-wrap justify-center gap-3 [text-shadow:none] [animation-delay:250ms]">
          <Link href="/contact" className="btn-light">Plan your journey</Link>
          <Link href="/tours" className="btn border border-white/80 text-white hover:bg-white hover:text-ink">See trips and prices</Link>
        </div>
      </div>
    </section>
  );
}
