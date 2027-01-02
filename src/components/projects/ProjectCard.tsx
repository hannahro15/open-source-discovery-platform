import Link from "next/link";
import { ProjectLinks } from "@/components/ProjectLinks";
import { RelativeDate } from "@/components/RelativeDate";
import { route } from "@/routes.generated";
import { getLanguageColour } from "@/lib/languageColours";
import { helpTypeLabels } from "@/lib/listingRules";
import {
  getProjectPath,
  getRepoDetails,
  type Project,
} from "@/lib/projectHelpers";

const linkClassName =
  "rounded underline-offset-4 hover:text-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

const pillClassName =
  "inline-flex items-center rounded-full border border-border px-2 py-0.5 text-xs wrap-anywhere";

export function ProjectCard({ project }: { project: Project }) {
  const { owner } = getRepoDetails(project.repoUrl);
  const frameworks = project.frameworks ?? [];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card text-left text-foreground">
      <div className="flex flex-1 gap-3 px-4 py-4">
        {/* Repository icon, the same size as the issue icon in the list. */}
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          aria-hidden="true"
          className="mt-1 size-4 shrink-0 text-primary"
        >
          <path d="M3 13V3a1.5 1.5 0 0 1 1.5-1.5H13v10H4.5a1.5 1.5 0 0 0 0 3H13v-3" />
        </svg>

        <div className="min-w-0 flex-1">
          <h2 className="m-0 text-xl leading-snug font-semibold text-heading">
            <Link href={getProjectPath(project)} className={linkClassName}>
              {project.name}
            </Link>
          </h2>
          {owner ? <p className="text-sm text-muted">By {owner}</p> : null}
          <p className="mt-2 text-[0.9375rem] leading-relaxed">
            {project.description}
          </p>

          <ul
            role="list"
            aria-label="Help needed"
            className="mt-3 flex list-none flex-wrap gap-1.5"
          >
            {project.helpTypes.map((helpType) => (
              <li
                key={helpType}
                className={`${pillClassName} border-help-chip-border text-help-chip-foreground`}
              >
                {helpTypeLabels[helpType]}
              </li>
            ))}
          </ul>

          {project.topics.length > 0 ? (
            <ul
              role="list"
              aria-label="Topics"
              className="mt-1.5 flex list-none flex-wrap gap-1.5"
            >
              {project.topics.map((topic) => (
                <li key={topic}>
                  <Link
                    href={route("projects", {}, { query: { topic } })}
                    className={`${linkClassName} ${pillClassName} bg-chip-background text-chip-foreground`}
                  >
                    #{topic}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
            {project.language || frameworks.length > 0 ? (
              <ul
                role="list"
                aria-label="Built with"
                className="flex list-none flex-wrap gap-x-3"
              >
                {project.language ? (
                  <li className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-full"
                      style={{
                        backgroundColor: getLanguageColour(project.language),
                      }}
                    />
                    {project.language}
                  </li>
                ) : null}
                {frameworks.map((framework) => (
                  <li key={framework}>{framework}</li>
                ))}
              </ul>
            ) : null}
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
      </div>

      <div className="border-t border-border bg-project-band px-4 py-3 text-sm text-muted">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}
