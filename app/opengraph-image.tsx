import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Browser.supply — Premium Framer templates";

export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#000000",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -120,
          width: 720,
          height: 720,
          display: "flex",
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(139,139,245,0.30) 0%, rgba(139,139,245,0) 65%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -160,
          left: -100,
          width: 520,
          height: 520,
          display: "flex",
          borderRadius: 9999,
          background:
            "radial-gradient(circle, rgba(139,139,245,0.16) 0%, rgba(139,139,245,0) 65%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 28,
          right: 28,
          bottom: 28,
          display: "flex",
          borderRadius: 36,
          borderWidth: 1,
          borderStyle: "solid",
          borderColor: "rgba(255,255,255,0.10)",
        }}
      />
      <svg
        width="200"
        height="200"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
    </div>,
    { ...size },
  );
}
