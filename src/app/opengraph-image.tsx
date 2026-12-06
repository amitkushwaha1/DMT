import { ImageResponse } from "next/og";

export const alt = "Digimark Technologies — get found on Google, get quoted by AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0A1F44",
          padding: "64px 72px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -160,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "rgba(28, 77, 141,0.4)",
            filter: "blur(100px)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16, position: "relative" }}>
          <div
            style={{
              width: 46,
              height: 46,
              background: "#FFFFFF",
              color: "#0A1F44",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 800,
              borderRadius: 8,
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#FFFFFF", fontSize: 28, fontWeight: 800, letterSpacing: -0.5 }}>
              DIGIMARK
            </div>
            <div style={{ color: "#7FA8FF", fontSize: 12, fontWeight: 700, letterSpacing: 5 }}>
              TECHNOLOGIES
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", position: "relative" }}>
          <div style={{ color: "#7FA8FF", fontSize: 20, letterSpacing: 5, marginBottom: 24 }}>
            SEO · GEO · AEO · PERFORMANCE
          </div>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -3,
              maxWidth: 900,
            }}
          >
            Get found on Google.
          </div>
          <div
            style={{
              color: "#5B8DCB",
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.02,
              letterSpacing: -3,
            }}
          >
            Get quoted by AI.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            position: "relative",
            borderTop: "1px solid rgba(255,255,255,0.15)",
            paddingTop: 24,
            color: "#8FA8CE",
            fontSize: 20,
          }}
        >
          <div>Search-first growth, measured on pipeline.</div>
          <div style={{ color: "#FFFFFF", fontWeight: 600 }}>digimarktechnologies.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
