import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Boga Loka — mitra kebutuhan operasional bisnis kuliner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#174B38",
          color: "#F5F0E6",
          padding: "72px 76px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -130,
            top: -120,
            width: 470,
            height: 470,
            borderRadius: 999,
            border: "1px solid rgba(245,240,230,0.18)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 55,
            top: 80,
            width: 250,
            height: 250,
            borderRadius: 999,
            background: "#E8A04A",
            opacity: 0.95,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 190,
            top: 235,
            width: 170,
            height: 170,
            borderRadius: 999,
            background: "#174B38",
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 14,
              background: "#F5F0E6",
              color: "#174B38",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            BL
          </div>
          <div
            style={{
              fontSize: 27,
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            Boga Loka
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 780 }}>
          <div
            style={{
              display: "flex",
              fontSize: 17,
              letterSpacing: "0.2em",
              color: "#E8A04A",
              fontWeight: 700,
              marginBottom: 26,
            }}
          >
            BUSINESS PARTNER FOR F&B
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 60,
              lineHeight: 1.04,
              fontWeight: 800,
              letterSpacing: "-0.05em",
            }}
          >
            Satu mitra untuk kebutuhan bisnis kuliner Anda.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245,240,230,0.18)",
            paddingTop: 24,
            fontSize: 18,
            color: "rgba(245,240,230,0.65)",
          }}
        >
          <span>Bahan baku · Peralatan · Perlengkapan · Software Bisnis</span>
          <span style={{ color: "#E8A04A" }}>bogaloka.example</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
