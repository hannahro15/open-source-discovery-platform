import Link from "next/link";
import { ProjectTags } from "@/components/ProjectTags";
import {
  formatDate,
  getIssuesUrl,
  getProjectPath,
  getRepoDetails,
  type Project,
} from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner, displayLabel } = getRepoDetails(project.repoUrl);

  const goodFirstIssuesUrl = getIssuesUrl(project);

  return (
    <article className="flex h-full flex-col rounded-lg border border-black/10 bg-white p-6 text-left shadow-sm transition-shadow focus-within:border-black/20 focus-within:shadow-md hover:border-black/20 hover:shadow-md motion-reduce:transition-none">
      <h2 className="m-0 text-lg font-semibold">
        <Link href={getProjectPath(project)} className="link">
          {project.name}
        </Link>
      </h2>
      {owner ? (
        <p className="mt-1.5 text-sm text-black/70">By {owner}</p>
      ) : null}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-black/85">
        {project.description}
      </p>
      <ProjectTags project={project} />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5 text-xs text-black/65">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link text-sm font-medium break-all"
          >
            {displayLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={goodFirstIssuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link text-sm font-medium"
          >
            Good first issues
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <time dateTime={project.addedOn}>
          Added {formatDate(project.addedOn)}
        </time>
      </div>
    </article>
  );
}
