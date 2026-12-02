import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/content/site";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          border: "1px solid #2e3430",
        }}
      >
        {SITE_CONFIG.monogram}
      </div>
    ),
    { ...size }
  );
}
