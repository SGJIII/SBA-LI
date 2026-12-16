import { ImageResponse } from "next/og";
import { WaveGlyph } from "@/components/WaveGlyph";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#f8f6ef",
        background: "#102e42",
        border: "3px solid #f8f6ef",
        borderRadius: "50%",
      }}
    >
      <WaveGlyph width={35} height={35} strokeWidth={1.45} />
    </div>,
    size,
  );
}
