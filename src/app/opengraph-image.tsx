import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const size = {
  width: 1200,
  height: 630,
};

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
          backgroundColor: "#050505",
          color: "#ffffff",
          border: "1px solid #1F1F23",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 22,
              color: "#E50914",
              fontFamily: "monospace",
            }}
          >
            {siteConfig.name} {"//"} Teseract Creative Studios
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              color: "#A1A1AA",
              fontFamily: "monospace",
            }}
          >
            Chennai, India
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 58,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Engineering Intelligent Digital Experiences.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: "#A1A1AA",
              lineHeight: 1.4,
            }}
          >
            AI &amp; ML Engineer · Full-Stack Developer · Product Builder
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: 18,
            color: "#F59E0B",
            fontFamily: "monospace",
          }}
        >
          <span>CodeMind</span>
          <span>·</span>
          <span>CyberShield AI</span>
          <span>·</span>
          <span>VoiceGuard AI</span>
          <span>·</span>
          <span>Voyage AI</span>
          <span>·</span>
          <span>MECELFAB</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
