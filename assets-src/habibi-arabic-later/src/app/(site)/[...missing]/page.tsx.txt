import { notFound } from "next/navigation";

// With one root layout per language there is no app-wide 404, so any English address that does not exist
// lands here and shows (site)/not-found.tsx inside the site layout.
export default function Missing() {
  notFound();
}
