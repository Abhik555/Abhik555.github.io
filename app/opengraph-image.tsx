import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/content/site";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.roleLine}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#141816",
          color: "#f2eee4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#b7b5ad",
          }}
        >
          <span style={{ color: "#eb7247" }}>00 · INDEX</span>
          <span>{SITE_CONFIG.monogram}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 0.95,
            }}
          >
            {SITE_CONFIG.name}
          </div>
          <div style={{ fontSize: 34, color: "#eb7247", fontWeight: 500 }}>
            {SITE_CONFIG.roleLine}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2e3430",
            paddingTop: "24px",
            fontSize: 22,
            color: "#b7b5ad",
          }}
        >
          <span>{SITE_CONFIG.gradLine}</span>
          <span>001 — 004</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
