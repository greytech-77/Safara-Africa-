"use client";
import { useEffect } from "react";

// Touch screens have no hover, so the trip card's "View" label shows when the card is in view instead:
// most of the card (70%) inside the middle of the screen, leaving out a strip at the top and bottom.
// A card half scrolled out of a swipe row does not count. Sets data-inview on the card; the CSS in globals.css
// (under the trip card) shows the label. Watches for cards added later, e.g. after a filter or a page change.
export default function TripCardInView() {
  useEffect(() => {
    if (!matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute("data-inview", e.isIntersecting)),
      { rootMargin: "-15% 0px -15% 0px", threshold: 0.7 },
    );
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll(".trip-card").forEach((c) => { if (!seen.has(c)) { seen.add(c); io.observe(c); } });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
  return null;
}
