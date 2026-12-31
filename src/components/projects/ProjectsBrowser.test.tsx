import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { ProjectsBrowser } from "@/components/projects/ProjectsBrowser";
import type { Project } from "@/lib/projectHelpers";

let routerSearch = "";
let deferRouteUpdate = false;

const projectList = vi.hoisted(() => ({ loaded: false }));
vi.mock("@/data/projects.json", (importOriginal) => {
  projectList.loaded = true;
  return importOriginal();
});

vi.mock("next/navigation", async () => {
  const { useSyncExternalStore } = await import("react");
  return {
    usePathname: () => "/projects",
    useSearchParams: () =>
      new URLSearchParams(
        useSyncExternalStore(
          (listener) => {
            const notify = () => {
              routerSearch = window.location.search;
              listener();
            };
            window.addEventListener("routeupdate", notify);
            window.addEventListener("popstate", notify);
            return () => {
              window.removeEventListener("routeupdate", notify);
              window.removeEventListener("popstate", notify);
            };
          },
          () => routerSearch,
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

async function apply(user: UserEvent) {
  await user.click(screen.getByRole("button", { name: "Apply filters" }));
}

const mockLanguages = ["JavaScript", "C++"];
const mockTopics = ["music", "parser", "data"];

it("doesn't load projects.json, which would add it to the page's JavaScript", () => {
  expect(projectList.loaded).toBe(false);
});

describe("ProjectsBrowser", () => {
  beforeEach(() => {
    window.history.replaceState(null, "", "/projects");
    routerSearch = window.location.search;
    deferRouteUpdate = false;
    const replaceState = window.history.replaceState.bind(window.history);
    vi.spyOn(window.history, "replaceState").mockImplementation(
      (state, unused, url) => {
        replaceState(state, unused, url);
        if (!deferRouteUpdate) {
          routerSearch = window.location.search;
          window.dispatchEvent(new Event("routeupdate"));
        }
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

    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Data Parser" }),
    ).toBeInTheDocument();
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
    await apply(user);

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
    await apply(user);

    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Data Parser" }),
    ).not.toBeInTheDocument();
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
    await apply(user);

    expect(
      screen.getByText("No projects match these filters."),
    ).toBeInTheDocument();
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

    const searchInput = screen.getByLabelText(
      "Search projects",
    ) as HTMLInputElement;
    await user.type(searchInput, "zzzz");
    await apply(user);

    expect(
      screen.getByText("No projects match these filters."),
    ).toBeInTheDocument();

    const clearButton = screen.getByRole("button", {
      name: /clear all filters/i,
    });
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

  it("keeps the cursor while Next's search params are waiting to update", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );
    const input = screen.getByLabelText("Search projects") as HTMLInputElement;
    deferRouteUpdate = true;
    await user.type(input, "music{Enter}");
    await user.click(input);
    await user.keyboard("{Home}abc");

    expect(input.value).toBe("abcmusic");
    expect(input.selectionStart).toBe(3);
    expect(routerSearch).toBe("");
    expect(window.location.search).toBe("?q=music");

    act(() => window.dispatchEvent(new Event("routeupdate")));
    expect(input.value).toBe("abcmusic");
    expect(input.selectionStart).toBe(3);
  });

  it("clears the search when a link navigates to the unfiltered projects page", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const input = screen.getByLabelText("Search projects");
    await user.type(input, "music");
    await apply(user);
    expect(screen.getByText("1 project found")).toBeInTheDocument();

    act(() => {
      window.history.pushState(null, "", "/projects");
      window.dispatchEvent(new Event("routeupdate"));
    });

    expect(input).toHaveValue("");
    expect(screen.getByText("2 projects found")).toBeInTheDocument();
  });

  it("uses the topic chip URL instead of keeping the previous search", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const input = screen.getByLabelText("Search projects");
    await user.type(input, "data");
    await apply(user);
    expect(
      screen.getByRole("link", { name: "Data Parser" }),
    ).toBeInTheDocument();

    act(() => {
      window.history.pushState(null, "", "/projects?topic=music");
      window.dispatchEvent(new Event("routeupdate"));
    });

    expect(input).toHaveValue("");
    expect(screen.getByLabelText("Topic")).toHaveValue("music");
    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Data Parser" }),
    ).not.toBeInTheDocument();
  });

  it("restores the search and results on Back and Forward", async () => {
    window.history.replaceState(null, "", "/projects?q=music");
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );
    const input = screen.getByLabelText("Search projects");
    expect(input).toHaveValue("music");

    act(() => {
      window.history.pushState(null, "", "/projects?q=data");
      window.dispatchEvent(new Event("routeupdate"));
    });
    expect(input).toHaveValue("data");
    expect(
      screen.getByRole("link", { name: "Data Parser" }),
    ).toBeInTheDocument();

    act(() => window.history.back());
    await waitFor(() => {
      expect(input).toHaveValue("music");
      expect(
        screen.getByRole("link", { name: "Music Player" }),
      ).toBeInTheDocument();
    });

    act(() => window.history.forward());
    await waitFor(() => {
      expect(input).toHaveValue("data");
      expect(
        screen.getByRole("link", { name: "Data Parser" }),
      ).toBeInTheDocument();
    });
  });

  it("keeps whitespace typed in the search box when the URL omits an empty search", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );
    const input = screen.getByLabelText("Search projects");
    await user.type(input, "music{Enter}");
    await user.click(input);
    await user.keyboard("{Control>}a{/Control} {Enter}");
    expect(input).toHaveValue(" ");
    expect(window.location.search).toBe("");
    expect(screen.getByText("2 projects found")).toBeInTheDocument();
  });

  it("changes the list only when the filters are applied", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    await user.type(screen.getByLabelText("Search projects"), "a");
    await user.selectOptions(screen.getByLabelText("Language"), "C++");
    await user.selectOptions(screen.getByLabelText("Kind of help"), "docs");
    await user.selectOptions(screen.getByLabelText("Topic"), "data");
    expect(screen.getByText("2 projects found")).toBeInTheDocument();
    expect(window.location.search).toBe("");

    await apply(user);
    expect(screen.getByText("1 project found")).toBeInTheDocument();
    expect(window.location.search).toBe(
      "?language=C%2B%2B&topic=data&help=docs&q=a",
    );
  });

  it.each([
    ["Enter in the search box", (user: UserEvent) => user.keyboard("{Enter}")],
    [
      "the search button",
      (user: UserEvent) =>
        user.click(screen.getByRole("button", { name: "Search" })),
    ],
  ])("applies the filters with %s", async (_, submit) => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    await user.type(screen.getByLabelText("Search projects"), "music");
    expect(screen.getByText("2 projects found")).toBeInTheDocument();
    await submit(user);
    expect(screen.getByText("1 project found")).toBeInTheDocument();
  });

  it("filters by kind of help", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    await user.selectOptions(screen.getByLabelText("Kind of help"), "docs");
    await apply(user);

    expect(
      screen.getByRole("link", { name: "Data Parser" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Music Player" }),
    ).not.toBeInTheDocument();
  });

  it("opens and closes the filters by keyboard, and closes them once applied", async () => {
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );

    const toggle = screen.getByRole("button", { name: "Filters" });
    const panel = document.getElementById(
      toggle.getAttribute("aria-controls") ?? "",
    );
    expect(panel).toContainElement(screen.getByLabelText("Topic"));
    expect(panel).not.toContainElement(
      screen.getByLabelText("Search projects"),
    );
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveClass("hidden", "md:contents");

    toggle.focus();
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(panel).not.toHaveClass("hidden");
    await user.keyboard("{Enter}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    await user.keyboard("{Enter}");
    await user.selectOptions(screen.getByLabelText("Topic"), "music");
    await apply(user);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(panel).toHaveClass("hidden");
    expect(toggle).toHaveFocus();
  });

  it("counts the filters in use, the search included", async () => {
    window.history.replaceState(null, "", "/projects?topic=music&q=player");
    const user = userEvent.setup();
    render(
      <ProjectsBrowser
        projects={mockProjects}
        languages={mockLanguages}
        topics={mockTopics}
      />,
    );
    expect(
      screen.getByRole("button", { name: "Filters (2)" }),
    ).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Kind of help"), "code");
    expect(
      screen.getByRole("button", { name: "Filters (2)" }),
    ).toBeInTheDocument();
    await apply(user);
    expect(
      screen.getByRole("button", { name: "Filters (3)" }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.getByRole("button", { name: "Filters" })).toBeInTheDocument();
    expect(screen.getByText("2 projects found")).toBeInTheDocument();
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

    const languageSelect = screen.getByLabelText(
      "Language",
    ) as HTMLSelectElement;
    await user.selectOptions(languageSelect, "JavaScript");
    await apply(user);

    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Data Parser" }),
    ).not.toBeInTheDocument();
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
    await apply(user);

    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("link", { name: "Data Parser" }),
    ).not.toBeInTheDocument();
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

    const languageSelect = screen.getByLabelText(
      "Language",
    ) as HTMLSelectElement;
    const topicSelect = screen.getByLabelText("Topic") as HTMLSelectElement;

    await user.selectOptions(languageSelect, "C++");
    await user.selectOptions(topicSelect, "music");
    await apply(user);

    expect(
      screen.getByText("No projects match these filters."),
    ).toBeInTheDocument();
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

    const searchInput = screen.getByLabelText(
      "Search projects",
    ) as HTMLInputElement;
    const languageSelect = screen.getByLabelText(
      "Language",
    ) as HTMLSelectElement;

    await user.type(searchInput, "music");
    await user.selectOptions(languageSelect, "JavaScript");
    await apply(user);

    expect(
      screen.getByRole("link", { name: "Music Player" }),
    ).toBeInTheDocument();

    const clearButton = screen.getByRole("button", { name: "Clear filters" });
    await user.click(clearButton);

    await waitFor(() => {
      expect(searchInput.value).toBe("");
      expect(languageSelect.value).toBe("");
      expect(
        screen.getByRole("link", { name: "Music Player" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Data Parser" }),
      ).toBeInTheDocument();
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
    await apply(user);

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
    await apply(user);

    const clearButton = screen.getByRole("button", { name: "Clear filters" });
    await user.click(clearButton);

    expect(window.history.replaceState).toHaveBeenLastCalledWith(
      null,
      "",
      "/projects",
    );
  });
});
