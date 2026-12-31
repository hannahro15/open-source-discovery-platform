"use client";

import Link from "next/link";
import { useEffect } from "react";

// Only a fixed message is shown: the error itself may contain details
// that visitors shouldn't see.
export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Something went wrong</h1>
        <p>This page couldn&apos;t be loaded. Please try again.</p>
      </div>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <button type="button" className="btn" onClick={() => retry()}>
          Try again
        </button>
        <Link href="/" className="btn-outline">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
