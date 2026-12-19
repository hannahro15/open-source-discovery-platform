import Link from "next/link";
import { siteName } from "@/lib/site";

const focusClassName =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} hover:underline`;

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 px-6 py-4">
      <a
        href="#main"
        className={`${focusClassName} sr-only rounded bg-black font-medium text-white focus:not-sr-only focus:absolute focus:px-4 focus:py-2 focus:top-2 focus:left-2 focus:z-50`}
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link className={`${focusClassName} font-bold text-lg`} href="/">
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
