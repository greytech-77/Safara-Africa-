"use client";
import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import Carousel, { type CarouselItem } from "@/components/home/Carousel";

export type FilterJourney = CarouselItem & { groups: string[] };

// Journey carousel with filter pills (only pills that have journeys). Changing the filter starts again at the first item.
export default function CountryJourneys({ heading, journeys, pills, allHref, allLabel }: { heading: ReactNode; journeys: FilterJourney[]; pills: string[]; allHref: string; allLabel: string }) {
  const [pill, setPill] = useState("All");
  const shown = useMemo(() => (pill === "All" ? journeys : journeys.filter((j) => j.groups.includes(pill))), [pill, journeys]);
  const options = ["All", ...pills.filter((p) => journeys.some((j) => j.groups.includes(p)))];

  const toolbar = options.length > 2 && (
    <div role="group" aria-label="Filter journeys" className="no-scrollbar -mx-[6vw] flex gap-2.5 overflow-x-auto px-[6vw] lg:mx-0 lg:px-0">
      {options.map((p) => (
        <button
          key={p}
          type="button"
          aria-pressed={p === pill}
          onClick={() => setPill(p)}
          className={`min-h-[40px] shrink-0 rounded-[40px] border px-4 text-[15px] transition-colors duration-200 ${p === pill ? "border-ink bg-ink text-linen" : "border-line-strong text-ink hover:border-ink"}`}
        >
          {p}
        </button>
      ))}
    </div>
  );

  return (
    <Carousel
      label="journey"
      compact
      heading={heading}
      toolbar={toolbar || undefined}
      items={shown}
      footer={<Link href={allHref} className="btn-secondary">{allLabel}</Link>}
    />
  );
}
