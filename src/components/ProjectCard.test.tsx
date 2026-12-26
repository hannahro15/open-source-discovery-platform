import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectCard } from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";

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

describe("ProjectCard", () => {
  it("links the project name to its detail page", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("link", { name: "Hello World" })).toHaveAttribute(
      "href",
      "/projects/hello-world",
    );
  });

  it("shows the topics list when there are topics", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("list", { name: "Topics" })).toBeVisible();
  });

  it("omits the topics label and list when there are no topics", () => {
    render(<ProjectCard project={{ ...project, topics: [] }} />);

    expect(
      screen.queryByRole("list", { name: "Topics" }),
    ).not.toBeInTheDocument();
    expect(screen.queryByText("Topics")).not.toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Help needed" })).toBeVisible();
  });
});
