import { Fragment } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

// The site’s arrows, drawn as SVG and sized with the text around them. Never type → or › in a page: use these.
export function Arrow({ left, className = "" }: { left?: boolean; className?: string }) {
  const Icon = left ? ArrowLeft : ArrowRight;
  return <Icon aria-hidden strokeWidth={1.5} className={`inline-block size-[0.9em] shrink-0 align-[-0.1em] ${className}`} />;
}

// Between the steps of a breadcrumb
export const CrumbArrow = () => <ChevronRight aria-hidden strokeWidth={1.5} className="inline-block size-[1em] shrink-0 align-[-0.15em]" />;

// Content such as "Arusha → Tarangire" keeps its typed arrow in the data; this draws it as SVG (and reads it out as "to").
export function Route({ text }: { text: string }) {
  return text.split(/\s*([→←])\s*/).map((part, i) =>
    i % 2 ? <Fragment key={i}> <Arrow left={part === "←"} className="text-gold-dark" /><span className="sr-only">{part === "→" ? "to" : "إلى"}</span> </Fragment> : part,
  );
}
