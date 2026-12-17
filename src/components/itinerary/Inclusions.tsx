import { BedDouble, Binoculars, Car, Check, Droplets, Fish, Footprints, Plane, Ship, Sunrise, Ticket, UserRound, Utensils, X, type LucideIcon } from "lucide-react";

// Icon for an included item, from its wording. The first rule that matches wins.
const RULES: [RegExp, LucideIcon][] = [
  [/balloon/i, Sunrise],
  [/flight/i, Plane],
  [/fees|permit/i, Ticket],
  [/drinking water/i, Droplets],
  [/transfer/i, Car],
  [/whale shark/i, Fish],
  [/cruise|boat/i, Ship],
  [/hotel|lodge|camp|accommodation|tents|huts|nights|guesthouse/i, BedDouble],
  [/meals/i, Utensils],
  [/game drive/i, Binoculars],
  [/4x4|vehicle/i, Car],
  [/walk|visit|tour/i, Footprints],
  [/guide/i, UserRound],
];
const iconFor = (item: string) => RULES.find(([re]) => re.test(item))?.[1] ?? Check;

// What the price covers, beside the quieter list of costs to plan for yourself.
export default function Inclusions({ included, excluded }: { included: string[]; excluded: string[] }) {
  return (
    <div className="grid border-t border-line sm:max-lg:grid-cols-[3fr_2fr] xl:grid-cols-[3fr_2fr]">
      <div className="p-5 sm:p-7">
        <h3 className="text-[17px] font-semibold text-ink">Included in the price</h3>
        <ul className="mt-4 space-y-3.5">
          {included.map((x) => {
            const Icon = iconFor(x);
            return (
              <li key={x} className="flex gap-3.5 text-[15px] leading-[1.45] text-ink">
                <Icon aria-hidden strokeWidth={1.5} className="size-[21px] shrink-0 text-gold" />{x}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="border-t border-line bg-linen p-5 sm:p-7 sm:max-lg:border-l sm:max-lg:border-t-0 xl:border-l xl:border-t-0">
        <h3 className="text-[17px] font-semibold text-ink">Not included</h3>
        <ul className="mt-4 space-y-3">
          {excluded.map((x) => (
            <li key={x} className="flex gap-2.5 text-[15px] leading-[1.45] text-stone">
              <X aria-hidden strokeWidth={1.5} className="mt-[2px] size-[18px] shrink-0" />{x}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
