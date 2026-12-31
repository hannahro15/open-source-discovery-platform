import { cacheLife } from "next/cache";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getProjectGuides, withGitHubDetails } from "@/lib/github";
import type { Project } from "@/lib/projectHelpers";

vi.mock("next/cache", () => ({ cacheLife: vi.fn() }));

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
const pushed_at = "2026-12-28T01:30:18Z";
const repoApi = "https://api.github.com/repos/octocat/hello-world";
const labelsApi = `${repoApi}/labels?per_page=100`;
const fetchMock = vi.fn<typeof fetch>();

/** Answers with an error for whatever isn't given. */
function mockGitHub(
  answers: Record<string, () => Response>,
  counts: Record<string, number> = {},
) {
  fetchMock.mockImplementation(async (input) => {
    const url = new URL(String(input));
    const count = counts[url.searchParams.get("q") ?? ""];
    if (url.pathname === "/search/issues" && count !== undefined) {
      return Response.json({ total_count: count });
    }
    return answers[url.href]?.() ?? new Response("{}", { status: 404 });
  });
}

const withNames = (...names: string[]) => names.map((name) => ({ name }));
const search = (labels: string) =>
  `repo:octocat/hello-world is:issue is:open label:${labels}`;

describe("GitHub details", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    vi.stubEnv("GITHUB_TOKEN", "");
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.mocked(cacheLife).mockClear();
    fetchMock.mockReset();
  });

  it.each([
    ["MIT", { spdx_id: "MIT", name: "MIT License" }],
    ["Other licence", { spdx_id: "NOASSERTION", name: "Other" }],
    ["No licence", null],
  ])("adds the licence %s and the last update", async (licence, license) => {
    mockGitHub({
      [repoApi]: () => Response.json({ license, pushed_at }),
      [labelsApi]: () => Response.json([]),
    });

    expect(await withGitHubDetails(project)).toMatchObject({
      ...project,
      licence,
      lastUpdated: pushed_at,
    });
    expect(vi.mocked(cacheLife).mock.calls).toEqual([["days"], ["days"]]);
  });

  it("matches the labels on every page and counts their open issues", async () => {
    const nextPage = `${labelsApi}&page=2`;
    mockGitHub(
      {
        [labelsApi]: () =>
          Response.json(withNames("bug", "Good First Issue", "help-wanted"), {
            headers: { link: `<${nextPage}>; rel="next"` },
          }),
        [nextPage]: () =>
          Response.json(withNames("first-timers-only", "wontfix"), {
            headers: { link: `<${labelsApi}>; rel="prev"` },
          }),
      },
      {
        [search('"Good First Issue","first-timers-only"')]: 54,
        [search('"help-wanted"')]: 81,
      },
    );

    expect(await withGitHubDetails(project)).toEqual({
      ...project,
      matchedLabels: {
        beginner: ["Good First Issue", "first-timers-only"],
        helpWanted: ["help-wanted"],
      },
      issueCounts: { beginner: 54, helpWanted: 81 },
    });
  });

  it("counts the listing's own labels, and nothing for a group without labels", async () => {
    mockGitHub(
      { [labelsApi]: () => Response.json(withNames("good first issue")) },
      { [search('"easy"')]: 3 },
    );

    const listed = { ...project, issueLabels: { beginner: ["easy"] } };
    expect((await withGitHubDetails(listed)).issueCounts).toEqual({
      beginner: 3,
      helpWanted: undefined,
    });
    expect(
      fetchMock.mock.calls.filter(([url]) => String(url).includes("/search/")),
    ).toHaveLength(1);
  });

  it.each([
    ["the repository is gone", async () => new Response("{}", { status: 404 })],
    [
      "GitHub can't be reached",
      async () => {
        throw new TypeError("fetch failed");
      },
    ],
    ["the answer isn't JSON", async () => new Response("<html>")],
  ])("leaves the project as it is when %s", async (_, answer) => {
    fetchMock.mockImplementation(answer);

    const { issueCounts, ...rest } = await withGitHubDetails(project);
    expect(rest).toEqual(project);
    expect(issueCounts).toEqual({});
    // Asks again sooner than after a good answer.
    expect(new Set(vi.mocked(cacheLife).mock.calls.flat())).toEqual(
      new Set(["hours"]),
    );
  });

  it("sends the token only when there is one", async () => {
    mockGitHub({
      [repoApi]: () => Response.json({ license: null, pushed_at }),
    });
    const sent = () =>
      new Headers(fetchMock.mock.lastCall?.[1]?.headers).get("authorization");

    await withGitHubDetails(project);
    expect(sent()).toBeNull();

    vi.stubEnv("GITHUB_TOKEN", "a-token");
    await withGitHubDetails(project);
    expect(sent()).toBe("Bearer a-token");
  });

  it("links to the contributor files a project has", async () => {
    const contributing = `${project.repoUrl}/blob/main/.github/CONTRIBUTING.md`;
    const codeOfConduct = `${project.repoUrl}/blob/main/CODE_OF_CONDUCT.md`;
    const profile = (code_of_conduct_file: unknown) => ({
      [`${repoApi}/community/profile`]: () =>
        Response.json({
          files: {
            contributing: { html_url: contributing },
            code_of_conduct_file,
          },
        }),
    });

    mockGitHub(profile({ html_url: codeOfConduct }));
    expect(await getProjectGuides(project.repoUrl)).toEqual({
      contributing,
      codeOfConduct,
    });

    mockGitHub(profile(null));
    expect(await getProjectGuides(project.repoUrl)).toEqual({ contributing });
  });

  it("doesn't know the contributor files when GitHub doesn't answer", async () => {
    mockGitHub({});

    expect(await getProjectGuides(project.repoUrl)).toBeUndefined();
    expect(vi.mocked(cacheLife).mock.calls).toEqual([["hours"]]);
  });
});
