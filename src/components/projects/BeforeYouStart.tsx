import Link from "next/link";
import { NewTabLink } from "@/components/NewTabLink";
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

  return (
    <section aria-labelledby="before-you-start">
      <h2 id="before-you-start">Before you start</h2>
      <ul className="max-w-2xl list-disc space-y-2 pl-6">
        {guides.contributing ? (
          <li>
            Read{" "}
            <NewTabLink href={guides.contributing} className="link">
              {project.name}&apos;s contributing guide
            </NewTabLink>
          </li>
        ) : null}
        {guides.codeOfConduct ? (
          <li>
            Read{" "}
            <NewTabLink href={guides.codeOfConduct} className="link">
              {project.name}&apos;s Code of Conduct
            </NewTabLink>
          </li>
        ) : null}
        <li>
          Pick{" "}
          <NewTabLink
            href={beginnerIssues?.url ?? `${project.repoUrl}/issues`}
            className="link"
          >
            {beginnerIssues ? "a good first issue" : "an issue"}
          </NewTabLink>{" "}
          and ask to be assigned before you start
        </li>
        <li>
          New to open source?{" "}
          <Link href="/new-to-open-source" className="link">
            Read the steps
          </Link>
        </li>
      </ul>
    </section>
  );
}
