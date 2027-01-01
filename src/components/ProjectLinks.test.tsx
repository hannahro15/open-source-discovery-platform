import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProjectLinks } from "@/components/ProjectLinks";
import type { Project } from "@/lib/projectHelpers";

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

describe("ProjectLinks", () => {
  it("names the project, the count and the new tab in each link", () => {
    render(
      <ProjectLinks
        project={{ ...project, issueCounts: { beginner: 54, helpWanted: 81 } }}
      />,
    );

    const issues = `${project.repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A`;
    const expected = [
      [
        "54 good first issues in Hello World",
        `${issues}%22good+first+issue%22`,
      ],
      ["81 help wanted in Hello World", `${issues}%22help+wanted%22`],
      ["View Hello World on GitHub", project.repoUrl],
    ];
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(expected.length);
    links.forEach((link, index) => {
      const [name, href] = expected[index];
      expect(link).toHaveAccessibleName(`${name} (opens in a new tab)`);
      expect(link).toHaveAttribute("href", href);
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
      const icon = link.querySelector("svg.lucide-external-link");
      expect(icon).toBeVisible();
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("shows only the GitHub link when no open issue invites contributors", () => {
    render(
      <ProjectLinks
        project={{ ...project, issueCounts: { beginner: 0, helpWanted: 0 } }}
      />,
    );

    expect(screen.getByRole("link")).toHaveTextContent("View Hello World");
  });

  it("allows issue links to wrap inside a narrow project card", () => {
    const { container } = render(
      <ProjectLinks
        project={{ ...project, issueCounts: { beginner: 234, helpWanted: 81 } }}
      />,
    );

    expect(container.firstElementChild).toHaveClass("flex-wrap");
    for (const link of screen.getAllByRole("link")) {
      expect(link).toHaveClass("max-w-full", "whitespace-normal");
    }
  });
});
