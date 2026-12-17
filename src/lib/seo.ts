// Shared SEO values and JSON-LD builders.
import { site } from "@/content/site";

// Set NEXT_PUBLIC_SITE_URL in production (no trailing slash). Matches metadataBase in app/layout.tsx.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.safaraafrica.com").replace(/\/$/, "");
export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`);

export const publisher = {
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#organization`,
  name: site.name,
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: abs("/brand/logo-wildebeest.png") },
  ...(site.phone ? { telephone: site.phone } : {}),
  email: site.email,
  address: { "@type": "PostalAddress", ...(site.address ? { streetAddress: site.address[0] } : {}), addressLocality: "Arusha", addressCountry: "TZ" },
  ...(Object.values(site.social).some(Boolean) ? { sameAs: Object.values(site.social).filter(Boolean) } : {}),
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
});

export const ld = (...graph: object[]) => ({ "@context": "https://schema.org", "@graph": graph });
