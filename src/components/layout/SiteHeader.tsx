import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { NavLinks } from "@/components/layout/NavLinks";
import { navLinks, siteName } from "@/lib/site";
import { MobileMenu } from "@/components/layout/MobileMenu";
import logo from "@/app/icon.svg";

const focusClassName =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const linkClassName = `${focusClassName} hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-4 aria-[current=true]:font-semibold aria-[current=true]:underline aria-[current=true]:underline-offset-4`;

export function SiteHeader() {
  return (
    <header className="relative border-b border-black/10 py-4">
      <a
        href="#main"
        className={`${focusClassName} sr-only rounded bg-black font-medium text-white focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2`}
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-[12px] px-[24px] max-md:noscript:flex-wrap max-md:noscript:gap-y-3">
        <Link
          className={`${focusClassName} flex min-w-0 items-center gap-[10px] text-base font-bold md:text-lg`}
          href="/"
        >
          <Image
            src={logo}
            alt=""
            width={32}
            height={32}
            className="shrink-0"
          />
          <span className="min-w-0 [overflow-wrap:anywhere]">{siteName}</span>
        </Link>
        <nav
          aria-label="Main"
          className="hidden gap-6 md:flex noscript:flex max-md:noscript:w-full max-md:noscript:flex-wrap"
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
        <MobileMenu linkClassName={linkClassName} />
      </div>
    </header>
  );
}
