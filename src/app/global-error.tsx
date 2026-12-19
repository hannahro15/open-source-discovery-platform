"use client";

// Replaces the root layout when it fails, so it has its own <html> and
// <body> and doesn't rely on the site's styles.
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en-GB">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          margin: 0,
          padding: "3rem 1.5rem",
          textAlign: "center",
        }}
      >
        <title>Something went wrong</title>
        <h1>Something went wrong</h1>
        <p>The site couldn&apos;t be loaded. Please try again.</p>
        <p>
          <button type="button" onClick={() => retry()}>
            Try again
          </button>{" "}
          {/* A full page load, since the root layout itself has failed. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/">Go to the home page</a>
        </p>
      </body>
    </html>
  );
}
