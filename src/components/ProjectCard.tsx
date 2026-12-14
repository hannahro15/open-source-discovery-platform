import { getRepoDetails, type Project } from "@/lib/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner, displayLabel } = getRepoDetails(project.repoUrl);

  return (
    <article className="rounded-lg border border-black/10 bg-white p-5 text-left">
      <h2 className="text-lg font-semibold">{project.name}</h2>
      {owner ? <p className="mt-1 text-sm text-black/70">By {owner}</p> : null}
      <p className="mt-2 text-sm leading-relaxed text-black/85">{project.description}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-black/65">
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-sm font-medium text-blue-700 underline hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          {displayLabel}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <time dateTime={project.addedOn}>Added {project.addedOn}</time>
      </div>
    </article>
  );
}
