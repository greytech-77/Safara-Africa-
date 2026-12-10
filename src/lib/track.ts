// Analytics events. No analytics is installed yet, so this pushes to window.dataLayer (Google Tag Manager)
// and calls gtag/plausible if either is present; otherwise it does nothing.
type Params = Record<string, string | number | undefined>;

export type TrackEvent = "generate_lead" | "whatsapp_click" | "planner_signup" | "share" | "search" | "itinerary_view" | "tier_change" | "price_calc";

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
