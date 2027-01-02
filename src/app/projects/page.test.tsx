import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Projects from "@/app/projects/page";
import { getProjects, type Project } from "@/lib/projects";

// Keep ProjectsBrowser suspended, as it is while the page loads (and with
// JavaScript off), so the test sees the Suspense fallback.
vi.mock("next/navigation", () => ({
  usePathname: () => "/projects",
  useSearchParams: () => {
    throw new Promise(() => {});
  },
}));

vi.mock("@/lib/github", () => ({
  withGitHubDetails: async (project: Project) => ({
    ...project,
    licence: "MIT",
    lastUpdated: "2026-12-28T01:30:18Z",
  }),
}));

describe("projects page loading fallback", () => {
  it("shows the filter bar turned off, the count and the cards", async () => {
    const projects = getProjects();
    render(await Projects());

    expect(screen.getByLabelText("Search projects")).toBeDisabled();
    expect(screen.getByLabelText("Language")).toBeDisabled();
    expect(screen.getByLabelText("Kind of help")).toBeDisabled();
    expect(screen.queryByLabelText("Topic")).not.toBeInTheDocument();
    for (const name of [
      "Search",
      "Filters",
      "Apply filters",
      "Clear filters",
    ]) {
      expect(screen.getByRole("button", { name })).toBeDisabled();
    }
    expect(screen.getByRole("button", { name: "Filters" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );

    const count = screen.getByText(
      `${projects.length} ${projects.length === 1 ? "project" : "projects"} found`,
    );
    expect(count).toHaveClass("mt-5");

    // The cards are already there, under the same gap ProjectsBrowser uses.
    const firstCard = screen.getByRole("link", { name: projects[0].name });
    expect(firstCard).toBeInTheDocument();
    expect(firstCard.closest("ul")?.parentElement).toHaveClass("mt-6");
    // With what GitHub says about each project.
    expect(screen.getAllByText("MIT")).toHaveLength(projects.length);
    expect(screen.getAllByTitle("28 December 2026")).toHaveLength(
      projects.length,
    );
  });
});
