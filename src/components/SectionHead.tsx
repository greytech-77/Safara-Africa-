import Reveal from "./Reveal";
export default function SectionHead({ eyebrow, title, intro, center = false, light = false, reveal = true }: { eyebrow?: string; title: React.ReactNode; intro?: string; center?: boolean; light?: boolean; reveal?: boolean }) {
  return (
    <Reveal off={!reveal} className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className={`h-display text-4xl sm:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-5 text-lg leading-8 ${light ? "text-white/75" : "text-ink/70"}`}>{intro}</p>}
    </Reveal>
  );
}
