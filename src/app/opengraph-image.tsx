import { ImageResponse } from "next/og";

export const alt = "Open Source Discovery Platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#ededed",
          fontSize: 64,
          fontWeight: 700,
        }}
      >
        <div>Open Source Discovery Platform</div>
        <div style={{ fontSize: 28, marginTop: 16, opacity: 0.7 }}>
          Find open source projects that need help, and beginner-friendly tasks to start with.
        </div>
      </div>
    ),
    size,
  );
}
