import { NewTabLink } from "@/components/NewTabLink";
import { getIssueLinks, type Project } from "@/lib/projectHelpers";

const linkLayout =
  "max-w-full items-center gap-1 font-medium whitespace-normal";

// Shared by the project cards and each project's own page.
export function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      {getIssueLinks(project).map(({ group, text, url }) => (
        <NewTabLink
          key={group}
          href={url}
          className={`${linkLayout} inline-flex ${group === "beginner" ? "btn-outline" : "link"}`}
        >
          {text} <span className="sr-only">in {project.name}</span>
        </NewTabLink>
      ))}
      <NewTabLink
        href={project.repoUrl}
        className={`${linkLayout} link inline-flex`}
      >
        View <span className="sr-only">{project.name}</span> on GitHub
      </NewTabLink>
    </div>
  );
}
