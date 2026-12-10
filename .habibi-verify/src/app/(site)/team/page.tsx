import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import TeamCard from "@/components/TeamCard";
import { teamMembers, hasPhoto } from "@/content/team";
import roles from "@/content/data/team.json";

export const metadata: Metadata = { title: "Meet the team", description: "The Arusha-based team who plan and run your safari with Safara Africa Expeditions." };

export default function TeamPage() {
  return (
    <>
      <PageHero
        image="1631646109248-a7264aae1790"
        eyebrow="Meet the team"
        title="The people behind your journey"
        intro="We are a small team based in Arusha, at the foot of Mount Meru. Every safari is planned personally, from your first message to the moment you fly home."
      />

      <section className="bg-white py-24">
        <div className="container-x">
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((m) => (
              <li key={m.slug} id={m.slug} className="scroll-mt-32">
                <TeamCard m={m} photo={hasPhoto(m)} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#F1EADF] py-24">
        <div className="container-x">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {(roles as string[][]).map(([role, d]) => (
              <div key={role} className="flex gap-5">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-medium text-linen">{role.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
                <div><p className="font-serif text-xl">{role}</p><p className="mt-1 leading-7 text-ink/70">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Talk to our travel team" text="Tell us your dates and what you would love to see." />
    </>
  );
}
