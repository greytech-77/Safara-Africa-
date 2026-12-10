import PageHero from "./PageHero";
export default function LegalPage({ title, note, sections }: { title: string; note?: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHero image="1635595358293-03620e36be48" eyebrow={title} title={title} />
      <article className="container-x prose-safara max-w-3xl py-20">
        {note && <p className="!text-sm border-l-2 border-red-700/50 pl-4 !text-red-800/80">{note}</p>}
        {sections.map(([h, ps]) => (<div key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</div>))}
      </article>
    </>
  );
}
