import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Bee2Bix — B2B Wholesale & Inventory Ordering Platform";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const highlights = [
  "Distributor & Shop Portals",
  "Auto Stock Deduction",
  "Credit Limit Guard",
  "PDF Invoices & OTP Delivery",
];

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
          background: "linear-gradient(135deg, #0D1E2A 0%, #142B3B 55%, #1E3F56 100%)",
          padding: "56px 64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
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
            }}
          >
            <div
              style={{
                width: "44px",
                height: "44px",
                borderRadius: "12px",
                backgroundColor: "#F5B942",
                color: "#142B3B",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
              }}
            >
              B2
            </div>
            <div style={{ display: "flex", fontSize: "38px", fontWeight: 800 }}>
              <span>Bee</span>
              <span style={{ color: "#F5B942" }}>2</span>
              <span>Bix</span>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(245, 185, 66, 0.16)",
              border: "1px solid rgba(245, 185, 66, 0.45)",
              color: "#F5B942",
              padding: "10px 20px",
              borderRadius: "999px",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            Web-Based B2B SaaS
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>B2B Wholesale &amp;</span>
            <span style={{ color: "#F5B942" }}>Inventory Ordering Platform</span>
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#EAF0F3",
              opacity: 0.9,
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            Connect Distributors &amp; Retail Shop Owners across Groceries,
            Pharmacies, Hardware, and Multi-Category Wholesale.
          </div>
        </div>

        {/* Bottom Feature Pills */}
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
          {highlights.map((label) => (
            <div
              key={label}
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                color: "#FFFFFF",
                padding: "12px 20px",
                borderRadius: "14px",
                fontSize: "18px",
                fontWeight: 600,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
