import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BeforeYouStart } from "@/components/projects/BeforeYouStart";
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
const guides = {
  contributing: `${project.repoUrl}/blob/main/docs/CONTRIBUTING.md`,
  codeOfConduct: `${project.repoUrl}/blob/main/CODE_OF_CONDUCT.md`,
};

function linkTo(name: string) {
  return screen.getByRole("link", { name }).getAttribute("href");
}

describe("BeforeYouStart", () => {
  it("links to the project's own files, its good first issues and the steps", () => {
    render(<BeforeYouStart project={project} guides={guides} />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Before you start" }),
    ).toBeVisible();
    expect(
      linkTo("Hello World's contributing guide (opens in a new tab)"),
    ).toBe(guides.contributing);
    expect(linkTo("Hello World's Code of Conduct (opens in a new tab)")).toBe(
      guides.codeOfConduct,
    );
    expect(linkTo("a good first issue (opens in a new tab)")).toBe(
      `${project.repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`,
    );
    expect(linkTo("Read the steps")).toBe("/new-to-open-source");
  });

  it("leaves out a file the project doesn't have", () => {
    render(
      <BeforeYouStart
        project={project}
        guides={{ contributing: guides.contributing }}
      />,
    );

    expect(screen.getAllByRole("listitem")).toHaveLength(3);
    expect(screen.queryByText(/Code of Conduct/)).not.toBeInTheDocument();
  });

  it("links both files to the repository when GitHub didn't answer", () => {
    render(<BeforeYouStart project={project} />);

    expect(
      linkTo("Hello World's contributing guide (opens in a new tab)"),
    ).toBe(project.repoUrl);
    expect(linkTo("Hello World's Code of Conduct (opens in a new tab)")).toBe(
      project.repoUrl,
    );
  });

  it("links to all issues when no good first issue is open", () => {
    render(
      <BeforeYouStart
        project={{ ...project, issueCounts: { beginner: 0 } }}
        guides={guides}
      />,
    );

    expect(linkTo("an issue (opens in a new tab)")).toBe(
      `${project.repoUrl}/issues`,
    );
  });
});
