import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { RelativeDate } from "@/components/RelativeDate";
import { ProjectTags } from "@/components/projects/ProjectTags";
import {
  getIssuesUrl,
  getProjectPath,
  getRepoDetails,
  type Project,
} from "@/lib/projectHelpers";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner } = getRepoDetails(project.repoUrl);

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
      <div className="mt-auto space-y-3 pt-5 text-xs text-black/65">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1 text-sm font-medium"
          >
            <span>
              View <span className="sr-only">{project.name}</span> on GitHub{" "}
              <span className="sr-only">(opens in a new tab)</span>
            </span>
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
          </a>
          <a
            href={goodFirstIssuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-1 text-sm font-medium"
          >
            Good first issues{" "}
            <span className="sr-only">
              for {project.name} (opens in a new tab)
            </span>
            <ExternalLink className="size-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {project.licence ? (
            <span>
              <span className="sr-only">Licence: </span>
              {project.licence}
            </span>
          ) : null}
          {project.lastUpdated ? (
            <RelativeDate date={project.lastUpdated} prefix="Updated " />
          ) : null}
          <RelativeDate date={project.addedOn} />
        </div>
      </div>
    </article>
  );
}
