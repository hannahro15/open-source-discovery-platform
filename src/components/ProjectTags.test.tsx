import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectTags } from "@/components/ProjectTags";
import type { Project } from "@/lib/projects";

describe("ProjectTags", () => {
  it("renders topic chips as links to the topic filter page", () => {
    const project: Project = {
      id: 1,
      name: "Hello World",
      slug: "hello-world",
      repoUrl: "https://github.com/octocat/hello-world",
      description: "A small example project.",
      addedOn: "2026-12-12",
      helpTypes: ["code"],
      topics: ["music", "game dev"],
    };

    render(<ProjectTags project={project} />);

    const musicLink = screen.getByRole("link", { name: "music" });
    expect(musicLink).toHaveAttribute("href", "/projects?topic=music");
    expect(musicLink.className).toContain("chip-link");

    const gameDevLink = screen.getByRole("link", { name: "game dev" });
    expect(gameDevLink).toHaveAttribute("href", "/projects?topic=game%20dev");
  });

  it("renders help type chips as text, not links", () => {
    const project: Project = {
      id: 1,
      name: "Hello World",
      slug: "hello-world",
      repoUrl: "https://github.com/octocat/hello-world",
      description: "A small example project.",
      addedOn: "2026-12-12",
      helpTypes: ["code"],
      topics: ["music", "game dev"],
    };

    render(<ProjectTags project={project} />);

    expect(
      screen.queryByRole("link", { name: "Code" }),
    ).not.toBeInTheDocument();
    expect(screen.getByText("Code")).toBeInTheDocument();
  });
});
