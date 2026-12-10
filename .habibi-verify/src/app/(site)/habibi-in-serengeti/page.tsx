import HabibiPage from "@/components/habibi/HabibiPage";
import { habibiMetadata } from "@/components/habibi/habibiMetadata";

// Habibi in Serengeti, English. The Arabic version is /ar/habibi-in-serengeti (same component, locale "ar").
export const metadata = habibiMetadata("en");

export default function Page() {
  return <HabibiPage locale="en" />;
}
