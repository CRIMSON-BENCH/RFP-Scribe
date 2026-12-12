import { ImageResponse } from "next/og";

export const alt = "RFPScribe — AI proposals, grants & government contracts";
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
          background: "linear-gradient(135deg, #0F1829 0%, #1A2744 55%, #2A3A5C 100%)",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px", color: "#93c5fd", fontSize: 30, fontWeight: 700 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: "#4A6FA5", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 24 }}>RF</div>
          RFPScribe
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ color: "white", fontSize: 68, fontWeight: 700, lineHeight: 1.1 }}>
            Win more government work.
          </div>
          <div style={{ color: "#C9D4E6", fontSize: 34, lineHeight: 1.3 }}>
            Search SAM.gov, draft compliant proposals &amp; grants, check every requirement, and red-team your bid — affordable for small business.
          </div>
        </div>
        <div style={{ color: "#8296B5", fontSize: 24 }}>rfpscribe.com · a Crimson Bench company</div>
      </div>
    ),
    { ...size },
  );
}
