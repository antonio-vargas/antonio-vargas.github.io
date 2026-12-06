import { ImageResponse } from "next/og";
import { site } from "@/data/portfolio";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 20% 0%, #1e2a6b 0%, #07080d 55%)",
          color: "#eef0f6",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(135deg, #3b6cff, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            {site.initials}
          </div>
          <div style={{ fontSize: 26, color: "#a9aec0" }}>{site.location}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div
            style={{
              marginTop: 24,
              fontSize: 34,
              backgroundImage: "linear-gradient(90deg, #6b8cff, #a78bfa)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {site.title}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
