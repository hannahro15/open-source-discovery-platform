import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectTags } from "@/components/projects/ProjectTags";
import type { Project } from "@/lib/projectHelpers";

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
    const topicUrl = new URL(
      gameDevLink.getAttribute("href")!,
      "https://example.test",
    );
    expect(topicUrl.pathname).toBe("/projects");
    expect(topicUrl.searchParams.get("topic")).toBe("game dev");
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

  it("renders language before frameworks as plain chips", () => {
    render(
      <ProjectTags
        project={{
          slug: "example",
          helpTypes: ["code"],
          topics: ["web"],
          language: "JavaScript",
          frameworks: ["React", "Next.js"],
        }}
      />,
    );

    const list = screen.getByRole("list", { name: "Built with" });
    expect(
      within(list)
        .getAllByRole("listitem")
        .map((item) => item.textContent),
    ).toEqual(["JavaScript", "React", "Next.js"]);
    expect(within(list).queryByRole("link")).not.toBeInTheDocument();
    expect(list.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
  });

  it("renders frameworks without a language", () => {
    render(
      <ProjectTags
        project={{
          slug: "example",
          helpTypes: ["code"],
          topics: [],
          frameworks: ["React"],
        }}
      />,
    );
    expect(
      within(screen.getByRole("list", { name: "Built with" })).getByText(
        "React",
      ),
    ).toBeInTheDocument();
  });

  it("hides Built with when technologies are missing", () => {
    render(
      <ProjectTags
        project={{
          slug: "example",
          helpTypes: ["code"],
          topics: [],
          frameworks: [],
        }}
      />,
    );
    expect(screen.queryByText("Built with")).not.toBeInTheDocument();
  });
});
