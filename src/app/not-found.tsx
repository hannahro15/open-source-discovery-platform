import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Page not found</h1>
        <p>The page you were looking for doesn&apos;t exist or has moved.</p>
      </div>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <Link href="/projects" className="btn">
          Browse projects
        </Link>
        <Link href="/" className="btn-outline">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
