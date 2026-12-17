import { publish } from "@/content/site";
import PageHero from "./PageHero";

// The draft note shows only while you work on the site (npm run dev), never to visitors.
export default function LegalPage({ title, note, sections }: { title: string; note?: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHero image="1787250230779-562abca4ddf5" title={title} />
      <article className="container-x prose-safara max-w-3xl py-[48px]">
        {note && !publish.legalApproved && process.env.NODE_ENV === "development" && <p className="!text-sm border-l-2 border-red-700/50 pl-4 !text-red-800/80">{note}</p>}
        {sections.map(([h, ps]) => (<div key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</div>))}
      </article>
    </>
  );
}
