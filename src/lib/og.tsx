export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

export function clampOgText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

// Satori lays out each text run as one flex item, so a heading made of several runs does not wrap
// between them (#442). Each word gets its own item, and the heading wraps between words.
export function splitHighlightedTitle(
  title: string,
  highlight?: string,
): { word: string; highlighted: boolean }[] | null {
  if (!highlight || !title.includes(highlight)) {
    return null;
  }

  const start = title.indexOf(highlight);
  const words = (text: string, highlighted: boolean) =>
    text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, highlighted }));

  return [
    ...words(title.slice(0, start), false),
    ...words(highlight, true),
    ...words(title.slice(start + highlight.length), false),
  ];
}

export function OpenGraphImageLayout({
  title,
  description,
  eyebrow,
  logoSrc,
  tags,
  highlight,
}: {
  title: string;
  description: string;
  eyebrow?: string;
  logoSrc: string;
  tags?: string[];
  highlight?: string;
}) {
  const highlightedWords = splitHighlightedTitle(title, highlight);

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
        padding: "72px 80px 88px",
        position: "relative",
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
          width={100}
          height={100}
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
          fontSize: 64,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: -1,
          maxHeight: 160,
          flexShrink: 0,
          overflow: "hidden",
          ...(highlightedWords ? { flexWrap: "wrap", columnGap: 16 } : {}),
        }}
      >
        {highlightedWords
          ? highlightedWords.map(({ word, highlighted }, index) => (
              <span
                key={index}
                style={highlighted ? { color: "#2dd4bf" } : undefined}
              >
                {word}
              </span>
            ))
          : clampOgText(title, 60)}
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
      {tags && tags.length > 0 ? (
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 28 }}
        >
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                border: "2px solid #2dd4bf",
                color: "#99f6e4",
                borderRadius: 999,
                padding: "8px 18px",
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      ) : null}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 16,
          background: "#2dd4bf",
        }}
      />
    </div>
  );
}
