import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const line = { display: "flex" } as const;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0b", color: "#f1eee7", padding: 80, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: 60, width: 520, height: 520, borderRadius: 260, border: "2px solid #c8ff3d", opacity: 0.35, display: "flex" }} />
        <div style={{ ...line, fontSize: 40, fontWeight: 700 }}>
          {site.name}<span style={{ color: "#c8ff3d" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 700, lineHeight: 1, letterSpacing: -3, textTransform: "uppercase" }}>
          <div style={line}>We build digital</div>
          <div style={line}>experiences that</div>
          <div style={line}>move businesses</div>
          <div style={{ ...line, color: "#c8ff3d" }}>forward.</div>
        </div>
      </div>
    ),
    size
  );
}
