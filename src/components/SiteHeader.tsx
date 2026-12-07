import Link from "next/link";

const linkClassName =
  "rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function SiteHeader() {
  return (
    <header className="border-b border-black/10 px-6 py-4 dark:border-white/15">
      <div className="mx-auto flex max-w-5xl items-center justify-between">
        <Link className="font-bold text-lg text-foreground" href="/">
          Open Source Discovery Platform
        </Link>
        <nav aria-label="Main" className="flex gap-6">
          <Link className={linkClassName} href="/">
            Home
          </Link>
          <Link className={linkClassName} href="/projects">
            Projects
          </Link>
        </nav>
      </div>
    </header>
  );
}
