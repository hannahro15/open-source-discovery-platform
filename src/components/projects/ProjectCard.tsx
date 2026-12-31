import Link from "next/link";
import { RelativeDate } from "@/components/RelativeDate";
import { ProjectLinks } from "@/components/ProjectLinks";
import { ProjectTags } from "@/components/projects/ProjectTags";
import {
  getProjectPath,
  getRepoDetails,
  type Project,
} from "@/lib/projectHelpers";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { owner } = getRepoDetails(project.repoUrl);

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
        <ProjectLinks project={project} />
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
