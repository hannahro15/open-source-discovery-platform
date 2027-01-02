"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/site";
import { route } from "@/routes.generated";

interface NavLinksProps {
  linkClassName: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}

export function NavLinks({ linkClassName, onClick }: NavLinksProps) {
  const pathname = usePathname();

  return navLinks.map(({ href, label }) => (
    <Link
      key={href}
      className={linkClassName}
      href={href}
      onClick={onClick}
      aria-current={
        pathname === href
          ? "page"
          : href !== "/" &&
              pathname.startsWith(href + "/") &&
              !(
                href === route("projects") &&
                pathname.startsWith(route("projects.submit"))
              )
            ? "true"
            : undefined
      }
    >
      {label}
    </Link>
  ));
}
