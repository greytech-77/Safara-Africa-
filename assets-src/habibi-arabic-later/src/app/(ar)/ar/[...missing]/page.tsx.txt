import { notFound } from "next/navigation";

// Any /ar/... address that does not exist shows the Arabic 404 (ar/not-found.tsx).
export default function Missing() {
  notFound();
}
