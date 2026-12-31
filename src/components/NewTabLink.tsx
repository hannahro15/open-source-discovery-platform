import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

export function NewTabLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {/* One element, so that the underline has no gaps. */}
      <span>
        {children} <span className="sr-only">(opens in a new tab)</span>
      </span>
      <ExternalLink className="inline size-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}
