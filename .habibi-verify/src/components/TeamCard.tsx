import Image from "next/image";
import Link from "next/link";
import type { TeamMember } from "@/content/team";

// Portrait card for a team member: 3:4 photo (slightly grey until hover), serif name, gold role, optional detail line.
// A cream box stands in until the portrait file exists.
export default function TeamCard({ m, photo, href, sizes = "(min-width:1024px) 25vw, (min-width:768px) 50vw, 80vw" }: { m: TeamMember; photo: boolean; href?: string; sizes?: string }) {
  const body = (
    <>
      <div className="relative aspect-[3/4] overflow-hidden bg-[#EDE6DA]">
        {photo ? (
          <Image src={m.photo} alt={m.alt} fill sizes={sizes} className="object-cover grayscale-[20%] transition-[transform,filter] duration-[600ms] ease-out group-hover:scale-[1.04] group-hover:grayscale-0 group-focus-visible:scale-[1.04] group-focus-visible:grayscale-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
        ) : (
          <span role="img" aria-label={m.alt} className="absolute inset-0 grid place-items-center text-4xl font-light text-[#8A6532]/60">
            {m.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
          </span>
        )}
      </div>
      <h3 className="mt-5 font-serif text-[24px] font-normal leading-tight text-ink">{m.name}</h3>
      <p className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.18em] text-[#8A6532]">{m.role}</p>
      {m.detail && <p className="mt-2 text-[14px] text-[#6B7078]">{m.detail}</p>}
    </>
  );
  return href ? (
    <Link href={href} className="group block outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8A6532]">{body}</Link>
  ) : (
    <div className="group">{body}</div>
  );
}
