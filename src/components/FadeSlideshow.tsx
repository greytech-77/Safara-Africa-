"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Stacked images that cross-fade one into the next. Reduced motion: first image only.
export default function FadeSlideshow({ slides, sizes, interval = 4500 }: { slides: { src: string; alt: string }[]; sizes: string; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [slides.length, interval]);

  return (
    <>
      {slides.map((s, n) => (
        <Image
          key={s.src}
          src={s.src}
          alt={n === i ? s.alt : ""}
          aria-hidden={n !== i}
          fill
          sizes={sizes}
          className={`object-cover transition-opacity duration-[1500ms] ease-in-out ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  );
}
