import Link from "next/link";
import { helpTypeLabels } from "@/lib/listingRules";
import type { Project } from "@/lib/projects";

interface ProjectTagsProps {
    project: Pick<Project, "slug" | "helpTypes" | "topics">;
}

export function ProjectTags({ project }: ProjectTagsProps) {
    const helpLabelId = `${project.slug}-help-needed`;
    const topicsLabelId = `${project.slug}-topics`;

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