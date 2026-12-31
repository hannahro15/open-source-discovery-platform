import Link from "next/link";
import { repoUrl } from "@/lib/site";

const links = [
  { href: repoUrl, label: "GitHub repository", external: true },
  {
    href: `${repoUrl}/blob/main/CONTRIBUTING.md`,
    label: "Contributing guide",
    external: true,
  },
  {
    href: `${repoUrl}/blob/main/CODE_OF_CONDUCT.md`,
    label: "Code of Conduct",
    external: true,
  },
  { href: "/guidelines", label: "What can be listed", external: false },
  { href: "/faq", label: "FAQ", external: false },
  { href: "/privacy", label: "Privacy policy", external: false },
];

const linkClassName =
  "rounded hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-black/10 py-8 text-sm text-zinc-600">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 sm:flex-row sm:items-center sm:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map(({ href, label, external }) => (
              <li key={href}>
                {external ? (
                  <a className={linkClassName} href={href}>
                    {label}
                  </a>
                ) : (
                  <Link className={linkClassName} href={href}>
                    {label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <p>
          Open source under the{" "}
          <a className="link" href={`${repoUrl}/blob/main/LICENSE`}>
            MIT License
          </a>
        </p>
      </div>
    </footer>
  );
}
