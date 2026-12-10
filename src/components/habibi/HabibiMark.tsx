import { HABIBI } from "@/content/habibi";

// The Habibi in Serengeti mark: the Arabic name in Amiri and the English name in Cormorant italic.
// Used small (homepage banner, menus) and can be reused for social images and the brochure.
// `light` for use on photos or dark bands. For the page's own <h1>, see HabibiHero.
export default function HabibiMark({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span lang="ar" dir="rtl" className={`font-[family-name:var(--font-amiri)] text-[1.5em] font-bold leading-[1.3] ${light ? "text-[#E4D3B4]" : "text-gold-dark"}`}>
        {HABIBI.markAr}
      </span>
      <span lang="en" dir="ltr" className={`mt-1 font-[family-name:var(--font-display)] text-[1.15em] italic ${light ? "text-white" : "text-ink"}`}>
        {HABIBI.markEn}
      </span>
    </span>
  );
}
