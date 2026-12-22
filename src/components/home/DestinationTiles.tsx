import Image from "next/image";
import Link from "next/link";
import { img } from "@/content/site";
import type { Place } from "@/content/destinations";

// Destination tiles (the homepage design): 4 columns on desktop: the 1st tile is 2×2, the 6th spans the full row;
// region label and name at the bottom, the teaser slides in on hover or keyboard focus.
// fill (country pages, any number of places): the 1st tile is 2×2, then rows of four, and the last tiles widen so the
// last row ends flush; on phones (2 columns) an odd last tile takes the full row.
function spanFor(i: number, n: number, fill: boolean) {
  if (i === 0 && n > 1) return "lg:col-span-2 lg:row-span-2";
  if (!fill) return i === 5 ? "lg:col-span-4" : "";
  const phone = n % 2 === 1 && i === n - 1 ? "col-span-2" : "";
  const left = (n + 3) % 4; // tiles in the last desktop row (the 2×2 tile counts as four)
  let desk = phone ? "lg:col-span-1" : "";
  if (left === 1 && i === n - 1) desk = "lg:col-span-4";
  if (left === 2 && i >= n - 2) desk = "lg:col-span-2";
  if (left === 3 && i === n - 1) desk = "lg:col-span-2";
  return `${phone} ${desk}`;
}

export default function DestinationTiles({ places, fill = false }: { places: Place[]; fill?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {places.map((d, i) => (
        <Link key={d.slug} href={`/destinations/${d.slug}`} className={`group relative block min-h-[240px] isolate overflow-hidden rounded-2xl sm:min-h-[300px] ${spanFor(i, places.length, fill)}`}>
          <Image src={img(d.image, 1400)} alt={d.name} fill quality={85} sizes="(min-width:1024px) 50vw, 50vw" className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7">
            <span className="block text-[14px] text-white/90">{d.region}</span>
            <span className="mt-1 block font-serif text-2xl font-medium sm:text-4xl">{d.name}</span>
            <span className="mt-2 block max-h-0 overflow-hidden text-sm font-light text-white/90 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100">{d.teaser}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
