import { readFileSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/og";
import type { Locale } from "@/i18n/config";
import { HABIBI } from "@/content/habibi";

// Share image (1200×630) for Habibi in Serengeti, per language.
// The image generator cannot join Arabic letters correctly, so the mark is drawn with the English name and the
// tagline in the page’s language is left out for Arabic. [PLACEHOLDER] Replace with a designed image that shows the
// Arabic mark («حبيبي في سيرينغيتي») for each language (public/images/habibi/og-en.jpg and og-ar.jpg).
export const ogSize = { width: 1200, height: 630 };

export function habibiOgImage(locale: Locale) {
  // the generator cannot load a relative address, so the photo is read from public/ at build time
  const photo = `data:image/jpeg;base64,${readFileSync(join(process.cwd(), "public", HABIBI.hero.image)).toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#2B2620" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.75 }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "center", width: "100%", paddingLeft: 70, color: "#fff", fontFamily: "Georgia, serif" }}>
          <div style={{ display: "flex", fontSize: 140, fontStyle: "italic", lineHeight: 1 }}>Habibi</div>
          <div style={{ display: "flex", fontSize: 30, letterSpacing: 16, marginTop: 18, color: "#E4D3B4" }}>IN SERENGETI</div>
          {locale === "en" && <div style={{ display: "flex", fontSize: 30, fontStyle: "italic", marginTop: 36, maxWidth: 480 }}>{HABIBI.hero.tagline.en}</div>}
          <div style={{ display: "flex", fontSize: 22, marginTop: 40, color: "#E4D3B4" }}>Safara Africa Expeditions · Tanzania</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
