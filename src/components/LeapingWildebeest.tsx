import Image from "next/image";

// Booking page illustration: the wildebeest from the Safara logo (cut from public/brand/logo-wildebeest.png).
// Entrance: fade + slight upward float (.leap-in in globals.css), switched off for reduced motion.
export default function LeapingWildebeest({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/wildebeest-head.png"
      alt="The wildebeest from the Safara logo"
      width={610}
      height={318}
      sizes="(min-width: 1024px) 440px, 320px"
      className={`leap-in h-auto w-full ${className}`}
    />
  );
}
