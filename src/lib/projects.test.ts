import { describe, expect, it } from "vitest";
import {
  filterProjects,
  formatDate,
  getIssueLabels,
  getIssueLinks,
  getProjectBySlug,
  getProjectPath,
  getProjects,
  getProjectSearchDescription,
  getProjectStructuredData,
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
    frameworks: ["React", "Next.js"],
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

describe("getProjects", () => {
  const tiedProject: Project = {
    id: 10,
    name: "Delta Tool",
    slug: "delta-tool",
    repoUrl: "https://github.com/octocat/delta-tool",
    description: "A command-line tool",
    addedOn: "2026-01-01",
    helpTypes: ["code"],
    topics: ["cli"],
  };

  it("sorts newest first and higher IDs first when dates match", () => {
    const items = [...fixtures, tiedProject];

    expect(getProjects(items).map((project) => project.slug)).toEqual([
      "gamma-lib",
      "beta-docs",
      "delta-tool",
      "alpha-tool",
    ]);
  });

  it("does not change the input order", () => {
    const items = [...fixtures, tiedProject];
    const originalOrder = [...items];

    const sorted = getProjects(items);

    expect(sorted).not.toBe(items);
    expect(items).toEqual(originalOrder);
  });
});

describe("getProjectBySlug", () => {
  it("finds the project with the exact slug", () => {
    expect(getProjectBySlug("beta-docs", fixtures)).toBe(fixtures[1]);
  });

  it("returns undefined for an unknown slug", () => {
    expect(getProjectBySlug("unknown-project", fixtures)).toBeUndefined();
  });
});

describe("getProjectPath", () => {
  it("returns the project's path", () => {
    expect(getProjectPath(fixtures[0])).toBe("/projects/alpha-tool");
  });
});

describe("getProjectSearchDescription", () => {
  it("leads with the help needed, then the description unchanged", () => {
    expect(
      getProjectSearchDescription({
        description: "A musical match-3 game.",
        helpTypes: ["code", "design", "testing"],
      }),
    ).toBe("Help needed: code, design and testing. A musical match-3 game.");
  });

  it("joins one, two and four kinds of help", () => {
    const description = "A tool.";
    expect(
      getProjectSearchDescription({ description, helpTypes: ["code"] }),
    ).toBe("Help needed: code. A tool.");
    expect(
      getProjectSearchDescription({
        description,
        helpTypes: ["code", "design"],
      }),
    ).toBe("Help needed: code and design. A tool.");
    expect(
      getProjectSearchDescription({
        description,
        helpTypes: ["code", "docs", "design", "testing"],
      }),
    ).toBe("Help needed: code, docs, design and testing. A tool.");
  });

  it("leaves the description alone when no help is listed", () => {
    expect(
      getProjectSearchDescription({ description: "A tool.", helpTypes: [] }),
    ).toBe("A tool.");
  });
});

describe("getProjectStructuredData", () => {
  it("includes the project's page, topics and language", () => {
    expect(getProjectStructuredData(fixtures[0])).toEqual({
      "@type": "SoftwareSourceCode",
      name: "Alpha Tool",
      description: "A fast CLI tool",
      codeRepository: "https://github.com/octocat/alpha-tool",
      url: "https://open-source-discovery-platform.vercel.app/projects/alpha-tool",
      keywords: ["cli", "tooling"],
      programmingLanguage: "TypeScript",
    });
  });

  it("leaves out programmingLanguage when the listing has no language", () => {
    const data = getProjectStructuredData(fixtures[2]);

    expect(data).toEqual({
      "@type": "SoftwareSourceCode",
      name: "Gamma Lib",
      description: "Library for parsing",
      codeRepository: "https://github.com/octocat/gamma-lib",
      url: "https://open-source-discovery-platform.vercel.app/projects/gamma-lib",
      keywords: ["parser"],
    });
    expect(data).not.toHaveProperty("programmingLanguage");
  });
});

describe("getIssueLabels", () => {
  const matchedLabels = { beginner: ["first-timers-only"], helpWanted: [] };

  it("takes the listing's labels, then the matched ones, then the defaults", () => {
    expect(
      getIssueLabels({
        issueLabels: { helpWanted: ["bounty"] },
        matchedLabels,
      }),
    ).toEqual({ beginner: ["first-timers-only"], helpWanted: ["bounty"] });
    expect(getIssueLabels({ matchedLabels })).toEqual(matchedLabels);
    expect(getIssueLabels({})).toEqual({
      beginner: ["good first issue"],
      helpWanted: ["help wanted"],
    });
  });
});

describe("getIssueLinks", () => {
  const { repoUrl } = fixtures[0];
  const matchedLabels = {
    beginner: ["good first issue", "first-timers-only"],
    helpWanted: ["contributions welcome"],
  };
  const getTexts = (project: Parameters<typeof getIssueLinks>[0]) =>
    getIssueLinks(project).map(({ text }) => text);

  it("searches all labels of a group and shows its count", () => {
    expect(
      getIssueLinks({
        repoUrl,
        matchedLabels,
        issueCounts: { beginner: 54, helpWanted: 81 },
      }),
    ).toEqual([
      {
        group: "beginner",
        text: "54 good first issues",
        url: `${repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22%2C%22first-timers-only%22`,
      },
      {
        group: "helpWanted",
        text: "81 help wanted",
        url: `${repoUrl}/issues?q=is%3Aissue+is%3Aopen+label%3A%22contributions+welcome%22`,
      },
    ]);
  });

  it("leaves out a group without labels or open issues", () => {
    const issueCounts = { beginner: 1, helpWanted: 0 };
    expect(getTexts({ repoUrl, matchedLabels, issueCounts })).toEqual([
      "1 good first issue",
    ]);
    expect(
      getTexts({ repoUrl, matchedLabels: { beginner: [], helpWanted: [] } }),
    ).toEqual([]);
  });

  it("leaves out the number when GitHub didn't give it", () => {
    expect(getTexts({ repoUrl })).toEqual(["Good first issues", "Help wanted"]);
  });
});

describe("formatDate", () => {
  it("formats a date as day, full month and year", () => {
    expect(formatDate("2026-12-01")).toBe("1 December 2026");
  });
});

describe("getRepoDetails", () => {
  it("gets the owner from a GitHub link", () => {
    expect(getRepoDetails("https://github.com/octocat/hello-world")).toEqual({
      owner: "octocat",
    });
  });

  it("gets the owner when the link ends in .git", () => {
    expect(
      getRepoDetails("https://github.com/octocat/hello-world.git"),
    ).toEqual({
      owner: "octocat",
    });
  });

  it("returns no owner when the link isn't a valid URL", () => {
    expect(getRepoDetails("not a link")).toEqual({ owner: "" });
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
    const normalized = normalizeProjectFilters(
      { help: "docs" },
      languages,
      topics,
    );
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
    expect(
      filterProjects(fixtures, { topic: "docs" }).map((p) => p.slug),
    ).toEqual(["beta-docs"]);
  });

  it("filters by help", () => {
    expect(
      filterProjects(fixtures, { help: "testing" }).map((p) => p.slug),
    ).toEqual(["gamma-lib"]);
  });

  it("filters by q across name, description, topic, and language case-insensitively", () => {
    expect(filterProjects(fixtures, { q: "alpha" }).map((p) => p.slug)).toEqual(
      ["alpha-tool"],
    );
    expect(
      filterProjects(fixtures, { q: "parsing" }).map((p) => p.slug),
    ).toEqual(["gamma-lib"]);
    expect(
      filterProjects(fixtures, { q: "TOOLING" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
    expect(
      filterProjects(fixtures, { q: "python" }).map((p) => p.slug),
    ).toEqual(["beta-docs"]);
  });

  const helpSearchFixtures: Project[] = [
    ...fixtures,
    {
      id: 4,
      name: "Music App",
      slug: "music-app",
      repoUrl: "https://github.com/octocat/music-app",
      description: "A tool for composing songs",
      addedOn: "2026-04-01",
      helpTypes: ["design"],
      topics: ["music"],
    },
  ];

  it.each([
    { q: "design", expected: ["music-app"] },
    { q: "ACCESSIBILITY", expected: ["music-app"] },
    { q: "testing", expected: ["gamma-lib"] },
    { q: "review", expected: ["gamma-lib"] },
    { q: "writing", expected: ["alpha-tool", "beta-docs"] },
  ])("searches by the displayed help label $q", ({ q, expected }) => {
    expect(
      filterProjects(helpSearchFixtures, { q }).map((p) => p.slug),
    ).toEqual(expected);
  });

  it("combines help labels with other search words", () => {
    expect(
      filterProjects(helpSearchFixtures, { q: "music design" }).map(
        (p) => p.slug,
      ),
    ).toEqual(["music-app"]);
    expect(filterProjects(helpSearchFixtures, { q: "music testing" })).toEqual(
      [],
    );
  });

  it("ignores an empty q", () => {
    expect(filterProjects(fixtures, { q: "" })).toEqual(fixtures);
  });

  it("matches search words in any order", () => {
    expect(
      filterProjects(fixtures, { q: "alpha tool" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
    expect(
      filterProjects(fixtures, { q: "tool alpha" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
  });

  it("ignores extra spaces in q", () => {
    expect(
      filterProjects(fixtures, { q: "  alpha    tool  " }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
    expect(filterProjects(fixtures, { q: "   " })).toEqual(fixtures);
  });

  it("matches frameworks case-insensitively in search", () => {
    expect(filterProjects(fixtures, { q: "REACT" }).map((p) => p.slug)).toEqual(
      ["alpha-tool"],
    );
    expect(
      filterProjects(fixtures, { q: "next.js cli" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
  });

  it("searches by the GitHub owner's name", () => {
    expect(
      filterProjects(fixtures, { q: "octocat alpha" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
    expect(
      filterProjects(fixtures, { q: "alpha octocat" }).map((p) => p.slug),
    ).toEqual(["alpha-tool"]);
  });

  it("returns nothing when a search word does not match", () => {
    expect(filterProjects(fixtures, { q: "alpha missingword" })).toEqual([]);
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
