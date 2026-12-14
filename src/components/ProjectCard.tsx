import { getRepoDetails, type Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner, displayLabel } = getRepoDetails(project.repoUrl);

  return (
    <article className="flex h-full flex-col rounded-lg border border-black/10 bg-white p-6 text-left">
      <h2 className="text-lg font-semibold">{project.name}</h2>
      {owner ? <p className="mt-1.5 text-sm text-black/70">By {owner}</p> : null}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-black/85">{project.description}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5 text-xs text-black/65">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="link break-all text-sm font-medium"
        >
          {displayLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <time dateTime={project.addedOn}>Added {project.addedOn}</time>
      </div>
    </article>
  );
}
