import { ImageResponse } from "next/og";

// Fallback share image for the journal index and topic pages: /journal/og-image
// (posts use their own hero photo). A route rather than an opengraph-image file, so it never overrides post images.
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#5C3F26", padding: "72px 80px", color: "#fff" }}>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 8, color: "#c99a5b" }}>THE SAFARA JOURNAL</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, fontFamily: "Georgia, serif" }}>
          <span>Tanzania, answered</span>
          <span style={{ fontStyle: "italic", color: "#c99a5b" }}>by the people who guide it</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#c3cad4" }}>
          <span>Safari · Kilimanjaro · Zanzibar · Travel rules</span>
          <span>Safara Africa Expeditions · Tanzania</span>
        </div>
      </div>
    ),
    size,
  );
}
