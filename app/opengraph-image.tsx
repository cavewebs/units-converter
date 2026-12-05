import { ImageResponse } from "next/og"
import { SITE_NAME } from "@/lib/site"

export const alt = "Units Converter"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0f1c76",
          color: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{SITE_NAME}</div>
        <div style={{ fontSize: 32, marginTop: 24, opacity: 0.9 }}>Formulas, examples, and conversion tables</div>
      </div>
    ),
    { ...size },
  )
}
