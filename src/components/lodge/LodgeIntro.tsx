// The lodge introduction: its name in script, the tagline (h2) and the description, in one centred column.
export default function LodgeIntro({ name, tagline, paragraphs }: { name: string; tagline: string; paragraphs: string[] }) {
  return (
    <section id="lodge" aria-labelledby="lodge-title" className="px-[6%] pb-24 pt-12 md:pt-16">
      <div className="mx-auto max-w-[860px] text-center">
        <p aria-hidden className="script text-[44px] leading-[1.2] text-gold-light">{name}</p>
        <h2 id="lodge-title" className="mt-4 font-serif text-[36px] font-medium leading-[1.12] text-gold-dark md:text-[52px]">{tagline}</h2>
        <div className="mt-10 space-y-6 text-[17px] leading-[1.75] text-stone">
          {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    </section>
  );
}
