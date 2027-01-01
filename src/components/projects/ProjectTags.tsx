import Link from "next/link";
import { route } from "@/routes.generated";
import { helpTypeLabels } from "@/lib/listingRules";
import type { Project } from "@/lib/projectHelpers";
import { getLanguageColour } from "@/lib/languageColours";

interface ProjectTagsProps {
  project: Pick<
    Project,
    "slug" | "helpTypes" | "topics" | "language" | "frameworks"
  >;
}

export function ProjectTags({ project }: ProjectTagsProps) {
  const frameworks = project.frameworks ?? [];

  return (
    <div className="mt-4 flex flex-col gap-3 text-sm">
      <div>
        <ul className="chip-list" aria-label="Help needed">
          {project.helpTypes.map((helpType) => (
            <li
              key={helpType}
              className="chip rounded-md border border-help-chip-border bg-card text-help-chip-foreground"
            >
              {helpTypeLabels[helpType]}
            </li>
          ))}
        </ul>
      </div>
      {project.language || frameworks.length > 0 ? (
        <div>
          <ul className="chip-list" aria-label="Built with">
            {project.language ? (
              <li className="chip rounded-md border border-border bg-card">
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block size-2 rounded-full align-middle"
                  style={{
                    backgroundColor: getLanguageColour(project.language),
                  }}
                />
                {project.language}
              </li>
            ) : null}
            {frameworks.map((framework) => (
              <li
                key={framework}
                className="chip rounded-md border border-border bg-card"
              >
                {framework}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {project.topics.length > 0 ? (
        <div>
          <ul className="chip-list" aria-label="Topics">
            {project.topics.map((topic) => (
              <li key={topic}>
                <Link
                  className="chip chip-link"
                  href={route("projects", {}, { query: { topic } })}
                >
                  <span aria-hidden="true">#</span>
                  {topic}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
