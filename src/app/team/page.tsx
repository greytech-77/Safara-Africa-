import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import JsonLd from "@/components/journal/JsonLd";
import { TeamGrid, TeamState } from "@/components/team/TeamGrid";
import { publish, site } from "@/content/site";
import { teamMembers, teamPage, teamPreview } from "@/content/team";
import { abs, ld, publisher } from "@/lib/seo";
import { waLink } from "@/lib/whatsapp";

export const metadata: Metadata = { title: "Meet the team", alternates: { canonical: "/team" }, description: "The guides, planners and people behind the scenes who plan and run your safari with Safara Africa Expeditions." };

// Words and people: src/content/team.ts. Switch: publish.team in src/content/site.ts.
export default function TeamPage() {
  if (!publish.team) redirect("/about");
  const isPreview = teamPreview.length > 0;
  const people = isPreview ? teamPreview : teamMembers;
  const { intro } = teamPage;
  const departments = teamPage.departments.map((d) => ({ ...d, people: people.filter((m) => m.department === d.key) })).filter((d) => d.people.length > 0);
  const wa = waLink("Hello Safara Africa, I would like help planning a safari.");

  return (
    <div className="bg-linen">
      {teamMembers.length > 0 && (
        <JsonLd data={ld({ ...publisher, employee: teamMembers.map((m) => ({ "@type": "Person", name: m.name, jobTitle: m.role, image: abs(m.photo), worksFor: { "@id": publisher["@id"] } })) })} />
      )}

      {/* 1. TEAM PHOTO: no visible heading, the title is there for screen readers and search engines */}
      <section className="px-[6%] pt-6 lg:pt-8">
        <h1 className="sr-only">Meet the team</h1>
        <div className="relative mx-auto h-[360px] max-w-[1340px] overflow-hidden bg-tint lg:h-[clamp(400px,calc(100svh-165px),620px)]">
          <Image src={teamPage.heroImage} alt={teamPage.heroAlt} fill priority quality={85} sizes="(min-width:1520px) 1340px, 88vw" className="object-cover" />
        </div>
      </section>

      {/* 2. ASANTE, and the short history */}
      <section aria-label="Thank you" className="px-[6%] py-[48px] text-center lg:py-[64px]">
        <p lang="sw" className="script text-[54px] leading-[1.1] text-gold-dark">Asante</p>
        <p className="mx-auto mt-5 max-w-[860px] text-balance font-serif text-[clamp(26px,2.8vw,38px)] leading-[1.28] text-ink">
          {people.length ? intro.statement : intro.statement.replace("the work of the people on this page:", "the work of many people:")}
        </p>
        <p className="mx-auto mt-6 max-w-[720px] text-[17px] leading-[1.8] text-body">{intro.history}</p>
        <Link href={intro.historyLink.href} className="text-link mt-6 inline-flex items-center gap-2 text-[16px]">{intro.historyLink.label} <Arrow className="text-gold-dark" /></Link>
      </section>

      {/* 3. THE TEAM, by department (a department with nobody in it is hidden) */}
      {departments.length > 0 && (
        <TeamState slugs={people.map((m) => m.slug)}>
          <div className="px-[6%]">
            <div className="mx-auto max-w-[1340px]">
              {isPreview && (
                <p role="note" className="mb-8 border border-dashed border-line-strong bg-white p-4 text-center text-[15px] text-body">
                  Preview, seen only on your computer: these people are examples and are not shown on the live site. Add the real team in src/content/team.ts.
                </p>
              )}
              {departments.map((d) => (
                <section key={d.key} aria-labelledby={`${d.key}-title`} className="grid gap-8 border-t border-line py-[48px] lg:grid-cols-[minmax(0,1fr)_minmax(0,3.4fr)] lg:gap-10 lg:py-[64px]">
                  <div>
                    <p className="text-[13px] uppercase tracking-[0.14em] text-gold-dark">{d.people.length} {d.people.length === 1 ? "person" : "people"}</p>
                    <h2 id={`${d.key}-title`} className="mt-3 text-balance font-serif text-[clamp(34px,3.2vw,44px)] font-medium leading-[1.08] text-ink">{d.name}</h2>
                    <p className="mt-4 max-w-[420px] text-[16px] leading-[1.7] text-stone">{d.line}</p>
                  </div>
                  <TeamGrid people={d.people} />
                </section>
              ))}
            </div>
          </div>
        </TeamState>
      )}

      {/* 4. CLOSING */}
      <section aria-labelledby="team-cta" className="border-t border-line px-[6%] py-[56px] text-center lg:py-[72px]">
        <h2 id="team-cta" className="font-serif text-[clamp(34px,4vw,54px)] font-medium leading-[1.1] text-ink">
          Plan your safari with <span className="block font-normal italic text-gold-dark">{people.length ? "the people you just met" : "people who live here"}</span>
        </h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/contact" className="btn-primary">Plan your journey</Link>
          {wa ? <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-secondary">WhatsApp us</a> : <a href={`mailto:${site.email}`} className="btn-secondary">Email us</a>}
        </div>
      </section>
    </div>
  );
}
