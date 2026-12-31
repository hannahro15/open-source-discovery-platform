import Link from "next/link";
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
  const helpLabelId = `${project.slug}-help-needed`;
  const topicsLabelId = `${project.slug}-topics`;
  const builtWithLabelId = `${project.slug}-built-with`;
  const frameworks = project.frameworks ?? [];

  return (
    <div className="mt-4 flex flex-col gap-3 text-sm">
      <div>
        <p id={helpLabelId} className="mb-1.5 font-medium">
          Help needed
        </p>
        <ul className="chip-list" aria-labelledby={helpLabelId}>
          {project.helpTypes.map((helpType) => (
            <li key={helpType} className="chip">
              {helpTypeLabels[helpType]}
            </li>
          ))}
        </ul>
      </div>
      {project.language || frameworks.length > 0 ? (
        <div>
          <p id={builtWithLabelId} className="mb-1.5 font-medium">
            Built with
          </p>
          <ul className="chip-list" aria-labelledby={builtWithLabelId}>
            {project.language ? (
              <li className="chip">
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
              <li key={framework} className="chip">
                {framework}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {project.topics.length > 0 ? (
        <div>
          <p id={topicsLabelId} className="mb-1.5 font-medium">
            Topics
          </p>
          <ul className="chip-list" aria-labelledby={topicsLabelId}>
            {project.topics.map((topic) => (
              <li key={topic}>
                <Link
                  className="chip chip-link"
                  href={`/projects?topic=${encodeURIComponent(topic)}`}
                >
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
