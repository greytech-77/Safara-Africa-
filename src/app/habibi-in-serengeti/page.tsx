import { Amiri } from "next/font/google";
import HabibiPage from "@/components/habibi/HabibiPage";
import { notFound } from "next/navigation";
import { publish } from "@/content/site";
import { habibiMetadata } from "@/components/habibi/habibiMetadata";

// Habibi in Serengeti (English). The Arabic version is parked in assets-src/habibi-arabic-later until it goes live.
// Amiri is only for the few Arabic words on this page, so it loads here and not site-wide.
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], display: "swap", variable: "--font-amiri" });

export const metadata = habibiMetadata("en");

// Hidden until publish.habibi is on (content/site.ts).
export default function Page() {
  if (!publish.habibi) notFound();
  return (
    <div className={amiri.variable}>
      <HabibiPage locale="en" />
    </div>
  );
}
