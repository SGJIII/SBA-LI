import { ImageResponse } from "next/og";
import { WaveGlyph } from "@/components/WaveGlyph";

export const alt = "Shoreline Brokerage Services | Life insurance for collectors";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const ink = "#102e42";
  return new ImageResponse(
    <div style={{ ...size, display: "flex", position: "relative", flexDirection: "column", padding: "64px 72px", color: ink, background: "#f8f6ef" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <div style={{ display: "flex", width: 58, height: 58, border: "2px solid #102e42", borderRadius: "50%", alignItems: "center", justifyContent: "center" }}>
          <WaveGlyph width={36} height={36} strokeWidth={1.4} />
        </div>
        <div style={{ fontSize: 30, letterSpacing: -1 }}>Shoreline Brokerage Services</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 82, letterSpacing: -4, lineHeight: 1.08, marginTop: 100 }}>
        <span>Life insurance</span><span>for collectors</span>
      </div>
      <div style={{ fontSize: 24, marginTop: 65 }}>Premium financing for families with art and jewelry</div>
      <svg style={{ position: "absolute", top: 85, left: 675 }} width="505" height="470" viewBox="0 0 505 470">
        <circle cx="345" cy="165" r="105" fill="#e6ca98" />
        <path d="M16 375L176 135L171 377M176 136L296 55L292 378M296 57L445 367" fill="none" stroke={ink} strokeWidth="2" />
        <path d="M34 362L163 177Q120 292 139 345Z M181 160L242 207Q235 302 276 356L181 363Z M304 103L408 165Q392 271 451 343L301 362Z" fill="#fffdf5" stroke={ink} strokeWidth="4" />
        <path d="M302 61L385 75L302 86Z" fill="#a05635" />
        <path d="M41 373Q240 382 465 362L448 393L364 405H135Z" fill={ink} />
        {[0,1,2,3,4,5,6].map(i => <path key={i} d={`M${i*17} ${412+i*6}h${490-i*37}`} stroke="#385f70" strokeWidth="2" />)}
      </svg>
    </div>, size,
  );
}
