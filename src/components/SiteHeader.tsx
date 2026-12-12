import Link from "next/link";
import { siteName } from "@/lib/site";

const linkClassName =
  "rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 px-6 py-4">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link className="font-bold text-lg" href="/">
          {siteName}
        </Link>
        <nav aria-label="Main" className="flex gap-6">
          <Link className={linkClassName} href="/">
            Home
          </Link>
          <Link className={linkClassName} href="/projects">
            Projects
          </Link>
          <Link className={linkClassName} href="/submit-project">
            Submit Project
          </Link>
        </nav>
      </div>
    </header>
  );
}
