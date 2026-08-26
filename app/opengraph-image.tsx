import { ImageResponse } from "next/og";
import { WaveGlyph } from "@/components/WaveGlyph";

export const alt = "Shoreline Brokerage Services — SBA life insurance guidance";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 82px", color: "#fffdf8", background: "#092124" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ width: 62, height: 62, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #d2b477", borderRadius: "50%", color: "#d2b477" }}>
          <WaveGlyph width={35} height={35} strokeWidth={1.45} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: 27 }}>Shoreline</span><span style={{ marginTop: 5, fontSize: 13, letterSpacing: 5, textTransform: "uppercase", color: "#b8c8b8" }}>Brokerage Services</span></div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 980 }}>
        <div style={{ marginBottom: 20, color: "#d2b477", fontSize: 16, letterSpacing: 5, textTransform: "uppercase" }}>Life insurance for SBA borrowers</div>
        <div style={{ fontSize: 70, lineHeight: 1.03, letterSpacing: -3 }}>Keep your SBA closing moving forward.</div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#b8c8b8", fontSize: 17 }}><span>Clear guidance. Responsive follow-through.</span><span>CA · WA · OR</span></div>
    </div>,
    size,
  );
}
