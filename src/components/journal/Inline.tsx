import Link from "next/link";
import { Fragment } from "react";

// Renders **bold** and [link text](/path) inside a line of post text. Internal links use next/link.
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-ink">{bold[1]}</strong>;
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          return href.startsWith("/") ? (
            <Link key={i} href={href} className="text-[#8A6532] underline decoration-[#8A6532]/40 underline-offset-4 hover:text-[#5e431f]">{label}</Link>
          ) : (
            <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-[#8A6532] underline underline-offset-4 hover:text-[#5e431f]">{label}</a>
          );
        }
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
