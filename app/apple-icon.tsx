import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/content/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#141816",
          color: "#eb7247",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          borderRadius: 32,
        }}
      >
        {SITE_CONFIG.monogram}
      </div>
    ),
    { ...size }
  );
}
