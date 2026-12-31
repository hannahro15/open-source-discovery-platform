import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectFilters } from "@/components/projects/ProjectFilters";
import { ProjectList } from "@/components/projects/ProjectList";
import { ProjectsBrowser } from "@/components/projects/ProjectsBrowser";
import { withGitHubDetails } from "@/lib/github";
import {
  getProjectLanguages,
  getProjects,
  getProjectStructuredData,
  getProjectTopics,
  type Project,
} from "@/lib/projects";
import { feedAlternates, sharedOpenGraph } from "@/lib/site";

const title = "Browse small open source projects that need contributors";
const description =
  "Browse small open source projects that need help. Filter by language, topic and kind of help, then pick a good first issue and start contributing.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/projects", ...feedAlternates },
  openGraph: {
    ...sharedOpenGraph,
    url: "/projects",
    title,
    description,
  },
};

// Shown while ProjectsBrowser loads, and when JavaScript is off. It mirrors
// ProjectsBrowser's layout — the same filter bar turned off, room for the
// project count, and the same gaps above the cards — so the cards stay in
// the same place when the live version replaces it.
function ProjectsFallback({
  projects,
  languages,
  topics,
}: {
  projects: readonly Project[];
  languages: readonly string[];
  topics: readonly string[];
}) {
  return (
    <>
      <ProjectFilters disabled languages={languages} topics={topics} />
      <p className="mt-4 text-sm text-slate-700">
        {projects.length} {projects.length === 1 ? "project" : "projects"} found
      </p>
      <div className="mt-8">
        <ProjectList projects={projects} />
      </div>
    </>
  );
}

export default async function Projects() {
  const projects = await Promise.all(getProjects().map(withGitHubDetails));
  const languages = getProjectLanguages(projects);
  const topics = getProjectTopics(projects);

  return (
    <div className="page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: getProjectStructuredData(project),
          })),
        }}
      />
      <div className="page-header">
        <h1>Browse small open source projects</h1>
        <p className="mx-auto max-w-2xl text-black/75">
          Browse open source projects and filter by language, topic, and kind of
          help.{" "}
          <Link href="/new-to-open-source" className="link font-medium">
            New to open source?
          </Link>
        </p>
      </div>
      {projects.length === 0 ? (
        <div className="mx-auto mt-8 max-w-lg rounded-lg border border-black/10 bg-white p-8 text-center">
          <p className="text-base font-medium">No projects yet.</p>
          <p className="mt-2 text-sm text-black/75">
            Be the first to share an open source repository.{" "}
            <Link href="/submit-project" className="link font-medium">
              Submit a project
            </Link>
          </p>
        </div>
      ) : (
        <Suspense
          fallback={
            <ProjectsFallback
              projects={projects}
              languages={languages}
              topics={topics}
            />
          }
        >
          <ProjectsBrowser
            projects={projects}
            languages={languages}
            topics={topics}
          />
        </Suspense>
      )}
    </div>
  );
}
