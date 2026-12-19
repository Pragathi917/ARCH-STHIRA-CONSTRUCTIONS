import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";
export const alt = "ARCH STHIRA — Real Estate & Construction in Mysore & Mandya";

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
          backgroundColor: "#14281C",
          color: "#F8F5EE",
          padding: "64px 72px",
          border: "2px solid #C9A96E",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            fontSize: 22,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#C9A96E",
          }}
        >
          <span>ARCH STHIRA</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              color: "#F8F5EE",
            }}
          >
            Land to Handover.
          </div>
          <div
            style={{
              width: "100px",
              height: "2px",
              backgroundColor: "#C9A96E",
            }}
          />
          <div
            style={{
              fontSize: 26,
              color: "#DEC597",
            }}
          >
            Real Estate, Construction & Interiors · Mysore & Mandya, Karnataka
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            color: "rgba(248, 245, 238, 0.72)",
          }}
        >
          <span>Turnkey Residential & Commercial Delivery</span>
          <span>archsthira@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
