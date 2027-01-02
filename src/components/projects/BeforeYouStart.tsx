import Link from "next/link";
import { NewTabLink } from "@/components/NewTabLink";
import { route } from "@/routes.generated";
import type { ProjectGuides } from "@/lib/github";
import { getIssueLinks, type Project } from "@/lib/projectHelpers";

/** Without guides, which means GitHub didn't answer, both links go to the repository. */
export function BeforeYouStart({
  project,
  guides = { contributing: project.repoUrl, codeOfConduct: project.repoUrl },
}: {
  project: Project;
  guides?: ProjectGuides;
}) {
  const beginnerIssues = getIssueLinks(project).find(
    ({ group }) => group === "beginner",
  );

  const steps = [
    guides.contributing ? (
      <>
        Read{" "}
        <NewTabLink href={guides.contributing} className="link">
          {project.name}&apos;s contributing guide
        </NewTabLink>
      </>
    ) : null,
    guides.codeOfConduct ? (
      <>
        Read{" "}
        <NewTabLink href={guides.codeOfConduct} className="link">
          {project.name}&apos;s Code of Conduct
        </NewTabLink>
      </>
    ) : null,
    <>
      Pick{" "}
      <NewTabLink
        href={beginnerIssues?.url ?? `${project.repoUrl}/issues`}
        className="link"
      >
        {beginnerIssues ? "a good first issue" : "an issue"}
      </NewTabLink>{" "}
      and ask to be assigned before you start
    </>,
  ].filter(Boolean);

  return (
    <section aria-labelledby="before-you-start" className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h2
        id="before-you-start"
        className="m-0 text-xl font-semibold text-heading"
      >
        Before you start
      </h2>
      <ol
        role="list"
        className="mt-4 list-none divide-y divide-border"
      >
        {steps.map((step, index) => (
          <li key={index} className="flex gap-4 py-4">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
            >
              {index + 1}
            </span>
            <span className="min-w-0 pt-1">{step}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted">
        New to open source?{" "}
        <Link href={route("first-pr")} className="link">
          Read the steps
        </Link>
      </p>
    </section>
  );
}
