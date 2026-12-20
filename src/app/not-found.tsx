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
      <div className="mt-6 flex justify-center gap-4">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
        <Link href="/projects" className="btn">
          Browse projects
        </Link>
      </div>
    </div>
  );
}
