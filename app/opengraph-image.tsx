import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/config";

export const runtime = "edge";
export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0f1e",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Gradient accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)",
          }}
        />

        {/* Name */}
        <div
          style={{
            fontSize: 24,
            color: "#818cf8",
            marginBottom: 24,
            fontWeight: 500,
          }}
        >
          {siteConfig.author.name}
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#f9fafb",
            lineHeight: 1.1,
            marginBottom: 24,
            maxWidth: 900,
          }}
        >
          AI Systems & Full-Stack Engineer
        </div>

        {/* Description */}
        <div
          style={{
            fontSize: 22,
            color: "#9ca3af",
            maxWidth: 750,
            lineHeight: 1.5,
          }}
        >
          RAG pipelines · MarTech integrations · SaaS architecture
        </div>
      </div>
    ),
    { ...size }
  );
}
