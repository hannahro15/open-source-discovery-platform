import { ExternalLink } from "lucide-react";
import type { ReactNode } from "react";
import { getIssueLinks, type Project } from "@/lib/projectHelpers";

function NewTabLink({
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
      className={`${className} items-center gap-1 text-sm font-medium`}
    >
      {/* One element, so that the underline has no gaps. */}
      <span>
        {children} <span className="sr-only">(opens in a new tab)</span>
      </span>
      <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
    </a>
  );
}

// Shared by the project cards and each project's own page.
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      {getIssueLinks(project).map(({ group, text, url }) => (
        <NewTabLink
          key={group}
          href={url}
          // .btn-outline sets its own display, which only ! overrides.
          className={
            group === "beginner"
              ? "btn-outline inline-flex!"
              : "link inline-flex"
          }
        >
          {text} <span className="sr-only">in {project.name}</span>
        </NewTabLink>
      ))}
      <NewTabLink href={project.repoUrl} className="link inline-flex">
        View <span className="sr-only">{project.name}</span> on GitHub
      </NewTabLink>
    </div>
  );
}
