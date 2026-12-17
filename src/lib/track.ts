// Analytics events. Plausible loads when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set (app/layout.tsx). This also pushes to window.dataLayer (Google Tag Manager)
// and calls gtag/plausible if either is present; otherwise it does nothing.
type Params = Record<string, string | number | undefined>;

// Habibi in Serengeti events (same names in English and Arabic; the language is sent as a parameter):
// language_switch, package_open, currency_change, book_package, guide_video_play; plus whatsapp_click and generate_lead.
export type TrackEvent =
  | "generate_lead" | "whatsapp_click" | "planner_signup" | "share" | "search" | "itinerary_view" | "tier_change" | "price_calc"
  | "language_switch" | "package_open" | "currency_change" | "book_package" | "guide_video_play";

export function track(event: TrackEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...a: unknown[]) => void;
    plausible?: (e: string, o?: { props: Params }) => void;
  };
  try {
    w.dataLayer?.push({ event, ...params });
    w.gtag?.("event", event, params);
    w.plausible?.(event, { props: params });
  } catch {
    // analytics must never break the page
  }
}
