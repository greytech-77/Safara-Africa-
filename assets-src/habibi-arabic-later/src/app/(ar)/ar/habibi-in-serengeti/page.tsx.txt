import HabibiPage from "@/components/habibi/HabibiPage";
import { habibiMetadata } from "@/components/habibi/habibiMetadata";

// حبيبي في سيرينغيتي, Arabic. The English version is /habibi-in-serengeti (same component, locale "en").
export const metadata = habibiMetadata("ar");

export default function Page() {
  return <HabibiPage locale="ar" />;
}
