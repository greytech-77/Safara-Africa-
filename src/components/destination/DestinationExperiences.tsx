// "Experiences in Kenya": the experiences (src/content/experiences.ts) of the trips that go to this destination, each
// opening its own page. Hidden when no trip goes there.
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/home/SectionHeading";
import { EXPERIENCE_CARDS, experiencesOfTour } from "@/content/experiences";
import type { TourGroup } from "@/content/itinerary-core";

export default function DestinationExperiences({ name, trips, className = "" }: { name: string; trips: { slug: string; groups: TourGroup[] }[]; className?: string }) {
  const keys = new Set(trips.flatMap(experiencesOfTour));
  const list = EXPERIENCE_CARDS.filter((c) => keys.has(c.key));
  if (!list.length) return null;
  return (
    <section aria-labelledby="experiences-title" className={`bg-linen px-[6%] py-[48px] lg:py-[64px] ${className}`}>
      <div className="mx-auto w-full max-w-[1240px]">
        <SectionHeading id="experiences-title" title="Experiences" italic={`in ${name}`} className="mb-8 lg:mb-10" />
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {list.map((e) => (
            <li key={e.key}>
              <Link href={e.href} className="group relative block h-[220px] isolate overflow-hidden rounded-2xl bg-tint md:h-[300px]">
                <Image src={e.image} alt={e.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03] motion-reduce:transition-none" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-4 text-white md:p-5">
                  <span className="block font-serif text-[22px] font-medium leading-tight md:text-[26px]">{e.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
