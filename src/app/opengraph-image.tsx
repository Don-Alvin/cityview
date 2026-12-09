import { ImageResponse } from "next/og";
import { logoBackground, logoSrc } from "@/components/brand-images";

export const alt = "CityView Printers, print, branding and signage in Kisumu";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * CLAUDE.md: Open Graph matters more than usual here, because the buyer
 * shares links in WhatsApp groups and a bare link with no card converts
 * nothing. Generated rather than shipped as a designed PNG so it stays
 * in sync with the wordmark and costs no binary asset, and so the text
 * is literal source that can be read letter by letter (CLAUDE.md's rule
 * about text rendered into images, after a mockup once shipped with
 * "TOMORIROW" printed on a bag).
 *
 * Satori does not resolve CSS custom properties. Keep the red in sync
 * with the action colour in globals.css.
 */
const BRAND_DEEP = "#0d2444";
const BRAND = "#eb3237";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: BRAND_DEEP,
          color: "#ffffff",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            <div>Print, branding</div>
            <div>and signage.</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ width: 64, height: 4, background: BRAND }} />
            <div style={{ fontSize: 30 }}>Kisumu, Kenya</div>
          </div>
        </div>
        <div style={{ display: "flex", padding: 24, borderRadius: 12, background: logoBackground }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse embeds the supplied logo. */}
          <img src={logoSrc} width={268} height={226} alt="City View Branding and Printers" />
        </div>
      </div>
    ),
    { ...size },
  );
}
