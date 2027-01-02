import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "@/components/layout/NavLinks";
import { navLinks, siteName } from "@/lib/site";
import { MobileMenu } from "@/components/layout/MobileMenu";
import logo from "@/app/icon.svg";

const focusClassName =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} rounded px-2 py-1 text-surface-foreground hover:text-surface-accent hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-surface-accent aria-[current=page]:underline aria-[current=page]:underline-offset-4 aria-[current=true]:font-semibold aria-[current=true]:text-surface-accent aria-[current=true]:underline aria-[current=true]:underline-offset-4`;

export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-surface-border bg-surface py-2 text-surface-foreground">
      <a
        href="#main"
        className={`${focusClassName} sr-only rounded bg-surface-accent font-medium text-surface focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2`}
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-[12px] px-[24px] max-lg:noscript:flex-wrap max-lg:noscript:gap-y-3">
        <Link
          className={`${focusClassName} flex min-w-0 items-center gap-[10px] text-base font-bold lg:text-lg`}
          href="/"
        >
          <Image
            src={logo}
            alt=""
            width={32}
            height={32}
            className="shrink-0 rounded-[7px] ring-1 ring-surface-accent"
          />
          <span className="min-w-0 [overflow-wrap:anywhere]">{siteName}</span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden gap-6 lg:flex noscript:flex max-lg:noscript:w-full max-lg:noscript:flex-wrap"
        >
          {/* Reading the URL needs Suspense so routes still prerender with
              Cache Components. The fallback shows the same links. */}
          <Suspense
            fallback={navLinks.map(({ href, label }) => (
              <Link key={href} className={linkClassName} href={href}>
                {label}
              </Link>
            ))}
          >
            <NavLinks linkClassName={linkClassName} />
          </Suspense>
        </nav>
        <Suspense>
          <MobileMenu linkClassName={linkClassName} />
        </Suspense>
      </div>
    </header>
  );
}
