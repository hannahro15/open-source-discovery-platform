import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProjectList } from "@/components/ProjectList";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import {
  getProjectLanguages,
  getProjectTopics,
  getProjects,
} from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function Projects() {
  const projects = getProjects();
  const languages = getProjectLanguages(projects);
  const topics = getProjectTopics(projects);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Open Source Projects</h1>
        <p className="mx-auto mt-3 max-w-2xl text-black/75">
          Browse open source projects and filter by language, topic, and kind of
          help.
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
        <Suspense fallback={<ProjectList projects={projects} />}>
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
