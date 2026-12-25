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
}: {
  title: string;
  description: string;
  eyebrow?: string;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        background: "#0a0a0a",
        color: "#ededed",
        padding: "72px 80px",
      }}
    >
      {eyebrow ? (
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 600,
            color: "#a3a3a3",
            marginBottom: 28,
          }}
        >
          {clampOgText(eyebrow, 80)}
        </div>
      ) : null}
      <div
        style={{
          display: "flex",
          fontSize: 72,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -1,
          maxHeight: 320,
          overflow: "hidden",
        }}
      >
        {clampOgText(title, 90)}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 32,
          lineHeight: 1.35,
          color: "#d4d4d4",
          marginTop: 32,
          maxHeight: 180,
          overflow: "hidden",
        }}
      >
        {clampOgText(description, 180)}
      </div>
    </div>
  );
}
