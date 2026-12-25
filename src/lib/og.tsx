export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function clampOgText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export function OpenGraphImageLayout({
  title,
  description,
  eyebrow,
  logoSrc,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  logoSrc: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#1e293b",
        color: "#ffffff",
        fontFamily: "Geist",
        padding: "72px 80px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
          marginBottom: 20,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain img tags */}
        <img
          src={logoSrc}
          alt=""
          width={120}
          height={120}
          style={{ marginLeft: -22 }}
        />
        {eyebrow ? (
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 700,
              color: "#99f6e4",
              marginLeft: 8,
            }}
          >
            {clampOgText(eyebrow, 60)}
          </div>
        ) : null}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 72,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -1,
          maxHeight: 160,
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        {clampOgText(title, 60)}
      </div>
      <div
        style={{
          width: 120,
          height: 8,
          flexShrink: 0,
          borderRadius: 4,
          background: "#2dd4bf",
          marginTop: 28,
        }}
      />
      <div
        style={{
          display: "flex",
          fontSize: 32,
          lineHeight: 1.35,
          color: "#cbd5e1",
          marginTop: 28,
          maxHeight: 132,
          flexShrink: 0,
          overflow: "hidden",
        }}
      >
        {clampOgText(description, 180)}
      </div>
    </div>
  );
}
