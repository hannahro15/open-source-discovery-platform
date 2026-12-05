import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="px-6 py-4 bg-gray-800 text-white">
     <div className="flex items-center justify-between">
      <Link className="font-bold text-lg" href="/">
        Open Source Discovery Platform
      </Link>
      <nav aria-label="Main" className="flex gap-6 mr-6">
        <Link href="/">Home</Link>
        <Link href="/projects">Projects</Link>
      </nav>
        </div>
    </header>
  );
}