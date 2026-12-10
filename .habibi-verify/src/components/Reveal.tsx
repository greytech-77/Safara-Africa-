"use client";
import { useEffect, useRef, type ReactNode, type ElementType } from "react";

// off: render the same wrapper with no fade (used where a section should simply appear)
export default function Reveal({ children, as: Tag = "div", delay = 0, className = "", off = false }: { children: ReactNode; as?: ElementType; delay?: number; className?: string; off?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || off) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [off]);
  if (off) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
