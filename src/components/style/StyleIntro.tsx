// Introduction for the travel-style pages: a handwritten line, one serif sentence and two short lines of text, centred.
// Kept short, with no space under it, so the trip cards that follow come into view with the first scroll.
export default function StyleIntro({ script, line, text }: { script: string; line: string; text: string }) {
  return (
    <section aria-label="Introduction" className="bg-linen px-[6%] pt-[40px] text-center lg:pt-[48px]">
      <div className="mx-auto max-w-[860px]">
        <p className="script text-[40px] leading-[1.1] text-gold md:text-[50px]">{script}</p>
        <p className="mt-4 text-balance font-serif text-[26px] leading-[1.25] text-ink md:text-[34px]">{line}</p>
        <p className="mx-auto mt-4 max-w-[640px] text-[16px] leading-[1.7] text-body md:text-[17px]">{text}</p>
      </div>
    </section>
  );
}
