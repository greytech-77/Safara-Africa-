import { LEAP_PATH, LEAP_VIEWBOX } from "./leaping-wildebeest-path";

// Booking page illustration: the logo's wildebeest mid-leap, facing right, on its own. Swap the artwork in leaping-wildebeest-path.ts.
// Entrance: fade + slight upward float (.leap-in in globals.css), switched off for reduced motion.
export default function LeapingWildebeest({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${LEAP_VIEWBOX.width} ${LEAP_VIEWBOX.height}`} role="img" aria-label="A wildebeest mid-leap, from the Safara logo" className={`leap-in h-auto w-full ${className}`}>
      <path d={LEAP_PATH} fill="#5C3F26" fillRule="evenodd" />
    </svg>
  );
}
