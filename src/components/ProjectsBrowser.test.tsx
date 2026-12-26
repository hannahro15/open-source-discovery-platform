import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import type { Project } from "@/lib/projects";

vi.mock("next/navigation", async () => {
  const { useSyncExternalStore } = await import("react");
  return {
    usePathname: () => "/projects",
    useSearchParams: () => new URLSearchParams(
      useSyncExternalStore(
        (listener) => {
          window.addEventListener("routeupdate", listener);
          return () => window.removeEventListener("routeupdate", listener);
        },
        () => window.location.search,
      ),
    ),
  };
});

const mockProjects: Project[] = [
  {
    id: 1,
    name: "Music Player",
    slug: "music-player",
    repoUrl: "https://github.com/user/music-player",
    description: "A simple music player",
    addedOn: "2026-01-01",
    helpTypes: ["code"],
    topics: ["music"],
    language: "JavaScript",
  },
  {
    id: 2,
    name: "Data Parser",
    slug: "data-parser",
    repoUrl: "https://github.com/user/data-parser",
    description: "Parse various data formats",
    addedOn: "2026-02-01",
    helpTypes: ["docs"],
    topics: ["parser", "data"],
    language: "C++",
  },
];

const mockLanguages = ["JavaScript", "C++"];
const mockTopics = ["music", "parser", "data"];

describe("ProjectsBrowser", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/projects");
    const replaceState = window.history.replaceState.bind(window.history);
    vi.spyOn(window.history, "replaceState").mockImplementation(
      (state, unused, url) => {
        replaceState(state, unused, url);
        window.dispatchEvent(new Event("routeupdate"));
      },
    );
  });

  afterEach(() => vi.restoreAllMocks());

  it("renders projects", () => {
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    expect(screen.getByText("Music Player")).toBeInTheDocument();
    expect(screen.getByText("Data Parser")).toBeInTheDocument();
  });

  it("displays filter bar", () => {
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    expect(screen.getByLabelText("Search projects")).toBeInTheDocument();
    expect(screen.getByLabelText("Language")).toBeInTheDocument();
    expect(screen.getByLabelText("Topic")).toBeInTheDocument();
  });

  it("displays project count", () => {
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    expect(screen.getByText("2 projects found")).toBeInTheDocument();
  });

  it("displays 'projects' (plural) when multiple projects", () => {
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    expect(screen.getByText("2 projects found")).toBeInTheDocument();
  });

  it("displays 'project' (singular) when one project", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects");
    await user.type(searchInput, "music");

    expect(screen.getByText("1 project found")).toBeInTheDocument();
  });

  it("filters projects by search query", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects");
    await user.type(searchInput, "music");

    expect(screen.getByText("Music Player")).toBeInTheDocument();
    expect(screen.queryByText("Data Parser")).not.toBeInTheDocument();
  });

  it("shows no-results message when no projects match", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects");
    await user.type(searchInput, "nonexistent");

    expect(screen.getByText("No projects match these filters.")).toBeInTheDocument();
  });

  it("clears search and focuses input when 'clear all filters' is clicked", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects") as HTMLInputElement;
    await user.type(searchInput, "zzzz");

    expect(screen.getByText("No projects match these filters.")).toBeInTheDocument();

    const clearButton = screen.getByRole("button", { name: /clear all filters/i });
    await user.click(clearButton);

    await waitFor(() => {
      expect(searchInput.value).toBe("");
      expect(searchInput).toHaveFocus();
    });
  });

  it("preserves the cursor when inserting search text", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const input = screen.getByLabelText("Search projects") as HTMLInputElement;
    await user.type(input, "music");
    await user.keyboard("{Home}abc");

    expect(input.value).toBe("abcmusic");
    expect(input.selectionStart).toBe(3);
  });

  it("filters by language", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const languageSelect = screen.getByLabelText("Language") as HTMLSelectElement;
    await user.selectOptions(languageSelect, "JavaScript");

    expect(screen.getByText("Music Player")).toBeInTheDocument();
    expect(screen.queryByText("Data Parser")).not.toBeInTheDocument();
  });

  it("filters by topic", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const topicSelect = screen.getByLabelText("Topic") as HTMLSelectElement;
    await user.selectOptions(topicSelect, "music");

    expect(screen.getByText("Music Player")).toBeInTheDocument();
    expect(screen.queryByText("Data Parser")).not.toBeInTheDocument();
  });

  it("combines multiple filters with AND logic", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const languageSelect = screen.getByLabelText("Language") as HTMLSelectElement;
    const topicSelect = screen.getByLabelText("Topic") as HTMLSelectElement;

    await user.selectOptions(languageSelect, "C++");
    await user.selectOptions(topicSelect, "music");

    expect(screen.getByText("No projects match these filters.")).toBeInTheDocument();
  });

  it("clears filters when 'Clear filters' button is clicked", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects") as HTMLInputElement;
    const languageSelect = screen.getByLabelText("Language") as HTMLSelectElement;

    await user.type(searchInput, "music");
    await user.selectOptions(languageSelect, "JavaScript");

    expect(screen.getByText("Music Player")).toBeInTheDocument();

    const clearButton = screen.getByRole("button", { name: "Clear filters" });
    await user.click(clearButton);

    await waitFor(() => {
      expect(searchInput.value).toBe("");
      expect(languageSelect.value).toBe("");
      expect(screen.getByText("Music Player")).toBeInTheDocument();
      expect(screen.getByText("Data Parser")).toBeInTheDocument();
    });
  });

  it("updates URL when filters change", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects");
    await user.type(searchInput, "music");

    expect(window.history.replaceState).toHaveBeenCalledWith(
      null,
      "",
      expect.stringContaining("?q=music"),
    );
  });

  it("clears URL when all filters are cleared", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const searchInput = screen.getByLabelText("Search projects");
    await user.type(searchInput, "music");

    const clearButton = screen.getByRole("button", { name: "Clear filters" });
    await user.click(clearButton);

    expect(window.history.replaceState).toHaveBeenLastCalledWith(null, "", "/projects");
  });
});
