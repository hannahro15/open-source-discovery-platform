import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { getProjectGuides, withGitHubDetails } from "@/lib/github";
import { getProjects } from "@/lib/projects";

vi.mock("@/lib/github", () => ({
  getProjectGuides: vi.fn(),
  withGitHubDetails: vi.fn(),
}));

const [project] = getProjects();

async function renderBox() {
  render(
    await ProjectDetails({ params: Promise.resolve({ slug: project.slug }) }),
  );
  return within(screen.getByRole("complementary", { name: "At a glance" }));
}

describe("ProjectDetails", () => {
  it("shows the licence, last update and added date from GitHub", async () => {
    vi.mocked(withGitHubDetails).mockResolvedValue({
      ...project,
      licence: "MIT",
      lastUpdated: "2026-12-28T01:30:18Z",
      issueCounts: { beginner: 54 },
    });
    const contributing = `${project.repoUrl}/blob/main/CONTRIBUTING.md`;
    vi.mocked(getProjectGuides).mockResolvedValue({ contributing });
    const box = await renderBox();

    expect(box.getByText("Licence").nextSibling).toHaveTextContent("MIT");
    expect(
      box.getByText("Last updated").nextSibling?.firstChild,
    ).toHaveAttribute("title", "28 December 2026");
    expect(box.getByText("Added")).toBeVisible();
    expect(
      screen.getByRole("link", { name: /^54 good first issues in / }),
    ).toBeVisible();
    expect(
      screen.getByRole("link", { name: /contributing guide/ }),
    ).toHaveAttribute("href", contributing);
  });

  it("keeps the page and the added date without GitHub", async () => {
    vi.mocked(withGitHubDetails).mockResolvedValue(project);
    vi.mocked(getProjectGuides).mockResolvedValue(undefined);
    const box = await renderBox();

    expect(box.queryByText("Licence")).not.toBeInTheDocument();
    expect(box.queryByText("Last updated")).not.toBeInTheDocument();
    expect(box.getByText("Added")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "Before you start" }),
    ).toBeVisible();
  });
});
