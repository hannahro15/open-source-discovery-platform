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
    <div className="page">
      <div className="page-header">
        <h1>Open Source Projects</h1>
        <p className="mx-auto mt-3 max-w-2xl text-black/75">
          Browse and discover open source projects that match your interests and skills.
        </p>
      </div>
      {projects.length === 0 ? (
        <div className="mx-auto mt-8 max-w-lg rounded-lg border border-black/10 bg-white p-8 text-center">
          <p className="text-base font-medium">No projects yet.</p>
          <p className="mt-2 text-sm text-black/75">
            Be the first to share an open source repository.{" "}
            <Link
              href="/submit-project"
              className="link font-medium"
            >
              Submit a project
            </Link>
          </p>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="h-full">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
