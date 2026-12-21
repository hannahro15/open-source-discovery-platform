import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";

describe("ProjectCard", () => {
  it("renders the project name", () => {
    const project: Project = {
      id: 1,
      name: "Hello World",
      slug: "hello-world",
      repoUrl: "https://github.com/octocat/hello-world",
      description: "A small example project.",
      addedOn: "2026-12-12",
      helpTypes: ["code"],
      topics: ["example"],
    };

    render(<ProjectCard project={project} />);

    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });
});
