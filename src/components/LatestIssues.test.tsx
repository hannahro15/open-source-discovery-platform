import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LatestIssues } from "@/components/LatestIssues";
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

describe("LatestIssues", () => {
  it("links to the project, the issue and all projects", () => {
    render(
      <LatestIssues
        issues={[
          {
            project,
            title: "Fix a typo",
            url: `${project.repoUrl}/issues/7`,
            createdAt: "2020-01-02T10:00:00Z",
          },
        ]}
        projectCount={12}
      />,
    );

    const section = screen.getByRole("region", {
      name: "Latest good first issues",
    });
    const row = within(within(section).getByRole("listitem"));
    expect(row.getByRole("link", { name: "Hello World" })).toHaveAttribute(
      "href",
      "/projects/hello-world",
    );
    const issue = row.getByRole("link", {
      name: "Fix a typo (opens in a new tab)",
    });
    expect(issue).toHaveAttribute("href", `${project.repoUrl}/issues/7`);
    expect(issue).toHaveAttribute("target", "_blank");
    expect(row.getByTitle("2 January 2020")).toHaveTextContent(/^Opened /);
    expect(
      within(section).getByRole("link", { name: "See all 12 projects" }),
    ).toHaveAttribute("href", "/projects");
  });

  it("shows labels, the author and the comment count", () => {
    render(
      <LatestIssues
        issues={[
          {
            project,
            title: "Fix a typo",
            url: `${project.repoUrl}/issues/7`,
            createdAt: "2020-01-02T10:00:00Z",
            author: "octocat",
            comments: 1,
            labels: [{ name: "good first issue", color: "7057ff" }],
          },
          {
            project,
            title: "Add a test",
            url: `${project.repoUrl}/issues/8`,
            createdAt: "2020-01-03T10:00:00Z",
            author: "hubot",
            comments: 2,
          },
        ]}
        projectCount={12}
      />,
    );

    const first = screen
      .getByRole("link", { name: "Fix a typo (opens in a new tab)" })
      .closest("li") as HTMLElement;
    const second = screen
      .getByRole("link", { name: "Add a test (opens in a new tab)" })
      .closest("li") as HTMLElement;
    expect(
      within(first).getByRole("list", { name: "Labels" }),
    ).toHaveTextContent("good first issue");
    expect(within(first).getByText(/by octocat/)).toBeInTheDocument();
    expect(within(first).getByText("comment")).toBeInTheDocument();
    expect(within(second).queryByRole("list", { name: "Labels" })).toBeNull();
    expect(within(second).getByText("comments")).toBeInTheDocument();
  });

  it("shows nothing without issues", () => {
    const { container } = render(<LatestIssues issues={[]} projectCount={3} />);

    expect(container).toBeEmptyDOMElement();
  });
});
