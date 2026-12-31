import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProjectCard } from "@/components/projects/ProjectCard";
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

describe("ProjectCard", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("keeps the full date until hydration and then counts UTC days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-15T00:00:00Z"));
    const card = <ProjectCard project={project} />;
    const container = document.body.appendChild(document.createElement("div"));
    container.innerHTML = renderToString(card);

    const date = screen.getByRole("time");
    expect(date).toHaveTextContent("Added 12 December 2026");
    expect(date).toHaveAttribute("title", "12 December 2026");
    expect(date).toHaveAttribute("datetime", "2026-12-12");

    render(card, { container, hydrate: true });
    expect(screen.getByRole("time")).toBe(date);
    expect(date).toHaveTextContent("Added 3 days ago");
    expect(date).toHaveAttribute("title", "12 December 2026");
    expect(date).toHaveAttribute("datetime", "2026-12-12");
  });

  it("changes from today to yesterday at midnight UTC", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-12T23:59:59Z"));
    render(<ProjectCard project={project} />);

    expect(screen.getByRole("time")).toHaveTextContent("Added today");
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(screen.getByRole("time")).toHaveTextContent("Added yesterday");
  });

  it("shows the licence and last update when GitHub gives them", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-15T12:00:00Z"));
    const { rerender } = render(
      <ProjectCard
        project={{
          ...project,
          licence: "MIT",
          lastUpdated: "2026-12-14T09:30:00Z",
        }}
      />,
    );

    expect(screen.getByText("Licence:").parentElement).toHaveTextContent(
      "Licence: MIT",
    );
    const updated = screen.getByText("Updated yesterday");
    expect(updated).toHaveAttribute("title", "14 December 2026");
    expect(screen.getByText("Added 3 days ago")).toBeVisible();

    rerender(<ProjectCard project={project} />);
    expect(screen.queryByText("Licence:")).not.toBeInTheDocument();
    expect(screen.queryByText(/^Updated/)).not.toBeInTheDocument();
    expect(screen.getByText("Added 3 days ago")).toBeVisible();
  });

  it("shows the owner and description", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText("By octocat")).toBeVisible();
    expect(screen.getByText(project.description)).toBeVisible();
  });

  it("shows short link labels instead of the repository URL", () => {
    render(<ProjectCard project={project} />);

    expect(screen.getByText("View on GitHub")).toBeVisible();
    expect(screen.getByText("Good first issues")).toBeVisible();
    expect(screen.queryByText(/github\.com\//)).not.toBeInTheDocument();
  });

  it.each([
    ["View Hello World on GitHub", project.repoUrl],
    [
      "Good first issues for Hello World",
      `${project.repoUrl}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`,
    ],
  ])("identifies the project and new tab for %s", (name, href) => {
    render(<ProjectCard project={project} />);

    const link = screen.getByRole("link", {
      name: `${name} (opens in a new tab)`,
    });
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
    const icon = link.querySelector("svg.lucide-external-link");
    expect(icon).toBeVisible();
    expect(icon).toHaveAttribute("aria-hidden", "true");
  });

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
