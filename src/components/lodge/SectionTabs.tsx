export type SectionTab = { id: string; label: string };

// Bar under the lodge hero: "LODGE NAME:" then links to the sections of the page. Centred, wraps on phones.
// Smooth scrolling and the offset for the fixed site header come from html in globals.css.
export default function SectionTabs({ name, tabs }: { name: string; tabs: SectionTab[] }) {
  return (
    <nav aria-label={`${name} sections`} className="border-b border-line bg-tint px-[6%]">
      <ul className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-6 gap-y-1 py-3 text-[13px] uppercase tracking-[0.16em] md:gap-x-8 md:py-4">
        <li className="w-full text-center font-semibold text-ink sm:w-auto">{name}:</li>
        {tabs.map((t) => (
          <li key={t.id}>
            <a href={`#${t.id}`} className="inline-flex min-h-[36px] items-center font-medium text-gold-dark transition-colors duration-[250ms] hover:text-ink">
              {t.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
