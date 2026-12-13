import type { Metadata } from "next";
import projects from "@/data/projects.json";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
};

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-6 text-center">
      <h1 className="mt-8 mb-4 text-2xl font-bold">Open Source Projects</h1>
      <p>Browse and discover open source projects that match your interests and skills.</p>
      {projects.length === 0 ? (
        <div className="mt-8">
          <p>No projects yet.</p>
          <Link
            href="/submit-project"
            className="text-blue-500 underline"
          >
            Submit a project
          </Link>
        </div>
      ) : (
        <ul className="mt-4 space-y-4">
          {projects.map((project) => (
            <li key={project.id}>
              {project.name}
              <p>{project.description}</p>
              <Link
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 underline"
              >
                View Repository
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
