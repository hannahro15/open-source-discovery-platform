import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { getProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
};

export default function Projects() {
  const projects = getProjects();

  return (
    <div className="mx-auto max-w-5xl px-6 text-center">
      <h1 className="mt-8 mb-4 text-2xl font-bold">Open Source Projects</h1>
      <p>Browse and discover open source projects that match your interests and skills.</p>
      {projects.length === 0 ? (
        <div className="mt-8 rounded-lg border border-black/10 p-6">
          <p className="text-base font-medium">No projects yet</p>
          <p className="mt-2 text-sm text-black/75">
            Be the first to share an open source repository.{" "}
            <Link
              href="/submit"
              className="font-medium text-blue-700 underline hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Submit a project
            </Link>
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-4 text-left">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
