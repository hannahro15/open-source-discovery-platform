import { describe, expect, it } from "vitest";
import {
  filterProjects,
  getProjectLanguages,
  getProjectTopics,
  getRepoDetails,
  normalizeProjectFilters,
} from "@/lib/projects";
import type { Project } from "@/lib/projects";

const fixtures: Project[] = [
  {
    id: 1,
    name: "Alpha Tool",
    slug: "alpha-tool",
    repoUrl: "https://github.com/octocat/alpha-tool",
    description: "A fast CLI tool",
    addedOn: "2026-01-01",
    helpTypes: ["code", "docs"],
    topics: ["cli", "tooling"],
    language: "TypeScript",
  },
  {
    id: 2,
    name: "Beta Docs",
    slug: "beta-docs",
    repoUrl: "https://github.com/octocat/beta-docs",
    description: "Documentation site",
    addedOn: "2026-02-01",
    helpTypes: ["docs"],
    topics: ["docs", "web"],
    language: "Python",
  },
  {
    id: 3,
    name: "Gamma Lib",
    slug: "gamma-lib",
    repoUrl: "https://github.com/octocat/gamma-lib",
    description: "Library for parsing",
    addedOn: "2026-03-01",
    helpTypes: ["code", "testing"],
    topics: ["parser"],
  },
];

describe("getRepoDetails", () => {
  it("gets the owner and label from a GitHub link", () => {
    expect(getRepoDetails("https://github.com/octocat/hello-world")).toEqual({
      owner: "octocat",
      displayLabel: "github.com/octocat/hello-world",
    });
  });

  it("leaves .git out of the label", () => {
    expect(
      getRepoDetails("https://github.com/octocat/hello-world.git"),
    ).toEqual({
      owner: "octocat",
      displayLabel: "github.com/octocat/hello-world",
    });
  });

  it("returns the text as it is, with no owner, when the link isn't a valid URL", () => {
    expect(getRepoDetails("not a link")).toEqual({
      owner: "",
      displayLabel: "not a link",
    });
  });
});

describe("normalizeProjectFilters", () => {
  const languages = getProjectLanguages(fixtures);
  const topics = getProjectTopics(fixtures);

  it("trims values and drops invalid help", () => {
    const normalized = normalizeProjectFilters(
      {
        q: "  alpha  ",
        language: " TypeScript ",
        topic: " cli ",
        help: "nope",
      },
      languages,
      topics,
    );

    expect(normalized.q).toBe("alpha");
    expect(normalized.language).toBe("TypeScript");
    expect(normalized.topic).toBe("cli");
    expect(normalized.help).toBeUndefined();
  });

  it("keeps a valid help type", () => {
    const normalized = normalizeProjectFilters({ help: "docs" });
    expect(normalized.help).toBe("docs");
  });

  it("normalizes filter casing to available values", () => {
    const normalized = normalizeProjectFilters(
      { language: "TYPESCRIPT", topic: "CLI" },
      languages,
      topics,
    );

    expect(normalized.language).toBe("TypeScript");
    expect(normalized.topic).toBe("cli");
  });

  it("ignores unknown language and topic values", () => {
    const normalized = normalizeProjectFilters(
      { language: "UnknownLang", topic: "FakeTopic" },
      languages,
      topics,
    );

    expect(normalized.language).toBeUndefined();
    expect(normalized.topic).toBeUndefined();
  });
});

describe("filterProjects", () => {
  it("returns all when filters are empty", () => {
    expect(filterProjects(fixtures, {})).toEqual(fixtures);
  });

  it("filters by language and excludes projects missing language", () => {
    expect(
      filterProjects(fixtures, { language: "TypeScript" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
  });

  it("filters by topic", () => {
    expect(filterProjects(fixtures, { topic: "docs" }).map((p) => p.slug)).toEqual([
      "beta-docs",
    ]);
  });

  it("filters by help", () => {
    expect(filterProjects(fixtures, { help: "testing" }).map((p) => p.slug)).toEqual([
      "gamma-lib",
    ]);
  });

  it("filters by q across name, description, topic, and language case-insensitively", () => {
    expect(filterProjects(fixtures, { q: "alpha" }).map((p) => p.slug)).toEqual([
      "alpha-tool",
    ]);
    expect(filterProjects(fixtures, { q: "parsing" }).map((p) => p.slug)).toEqual([
      "gamma-lib",
    ]);
    expect(filterProjects(fixtures, { q: "TOOLING" }).map((p) => p.slug)).toEqual([
      "alpha-tool",
    ]);
    expect(filterProjects(fixtures, { q: "python" }).map((p) => p.slug)).toEqual([
      "beta-docs",
    ]);
  });

  it("ignores an empty q", () => {
    expect(filterProjects(fixtures, { q: "" })).toEqual(fixtures);
  });

  it("combines filters with AND", () => {
    expect(
      filterProjects(fixtures, {
        language: "TypeScript",
        topic: "cli",
        help: "code",
        q: "fast",
      }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);

    expect(
      filterProjects(fixtures, {
        language: "TypeScript",
        topic: "docs",
      }),
    ).toEqual([]);
  });
});

describe("getProjectLanguages", () => {
  it("returns unique sorted languages and omits undefined", () => {
    expect(getProjectLanguages(fixtures)).toEqual(["Python", "TypeScript"]);
  });
});

describe("getProjectTopics", () => {
  it("returns unique sorted topics", () => {
    expect(getProjectTopics(fixtures)).toEqual([
      "cli",
      "docs",
      "parser",
      "tooling",
      "web",
    ]);
  });
});
