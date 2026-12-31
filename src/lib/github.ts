import "server-only";
import { cacheLife } from "next/cache";
import {
  getIssueLabels,
  getIssueSearch,
  type IssueGroup,
  type Project,
} from "@/lib/projectHelpers";

type GitHubDetails = Pick<Project, "licence" | "lastUpdated">;

/** Links to the files a contributor should read first. One the project doesn't have is left out. */
export type ProjectGuides = { contributing?: string; codeOfConduct?: string };

// Labels that invite contributors, written as normalizeLabel leaves them.
const knownLabels: Record<IssueGroup, readonly string[]> = {
  beginner: ["goodfirstissue", "firsttimersonly", "beginnerfriendly"],
  helpWanted: ["helpwanted", "contributionswelcome", "upforgrabs"],
};

function normalizeLabel(label: string): string {
  return label.toLowerCase().replace(/[\s-]/g, "");
}

function getRepoName(repoUrl: string): string {
  return repoUrl.replace("https://github.com/", "");
}

async function fetchFromGitHub(url: string): Promise<Response> {
  const token = process.env.GITHUB_TOKEN;
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status}`);
  }
  return response;
}

async function getGitHubDetails(repoUrl: string): Promise<GitHubDetails> {
  "use cache";

  try {
    const response = await fetchFromGitHub(
      `https://api.github.com/repos/${getRepoName(repoUrl)}`,
    );
    const { license, pushed_at } = await response.json();
    let licence = "No licence";
    if (license) {
      // GitHub calls a licence that it doesn't recognise NOASSERTION.
      licence =
        license.spdx_id === "NOASSERTION" ? "Other licence" : license.spdx_id;
    }
    cacheLife("days");
    return { licence, lastUpdated: pushed_at };
  } catch (error) {
    console.warn(`No GitHub details for ${repoUrl}:`, error);
    // Leave them out for an hour rather than a day.
    cacheLife("hours");
    return {};
  }
}

/** Undefined when GitHub doesn't answer. */
export async function getProjectGuides(
  repoUrl: string,
): Promise<ProjectGuides | undefined> {
  "use cache";

  try {
    const response = await fetchFromGitHub(
      `https://api.github.com/repos/${getRepoName(repoUrl)}/community/profile`,
    );
    const { files } = await response.json();
    const guides = {
      contributing: files.contributing?.html_url,
      codeOfConduct: files.code_of_conduct_file?.html_url,
    };
    cacheLife("days");
    return guides;
  } catch (error) {
    console.warn(`No community profile for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function getMatchedLabels(
  repoUrl: string,
): Promise<Project["matchedLabels"]> {
  "use cache";

  try {
    const names: string[] = [];
    let url: string | undefined =
      `https://api.github.com/repos/${getRepoName(repoUrl)}/labels?per_page=100`;
    while (url) {
      const response = await fetchFromGitHub(url);
      const labels: { name: string }[] = await response.json();
      names.push(...labels.map((label) => label.name));
      url = response.headers.get("link")?.match(/<([^>]+)>; rel="next"/)?.[1];
    }
    const match = (group: IssueGroup) =>
      names.filter((name) => knownLabels[group].includes(normalizeLabel(name)));
    cacheLife("days");
    return { beginner: match("beginner"), helpWanted: match("helpWanted") };
  } catch (error) {
    console.warn(`No labels for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function countOpenIssues(
  repoUrl: string,
  labels: readonly string[],
): Promise<number | undefined> {
  "use cache";

  try {
    const search = new URLSearchParams({
      q: `repo:${getRepoName(repoUrl)} ${getIssueSearch(labels)}`,
      per_page: "1",
    });
    const response = await fetchFromGitHub(
      `https://api.github.com/search/issues?${search}`,
    );
    const { total_count } = await response.json();
    cacheLife("days");
    return total_count;
  } catch (error) {
    console.warn(`No issue count for ${repoUrl}:`, error);
    cacheLife("hours");
    return undefined;
  }
}

async function getIssueDetails({
  repoUrl,
  issueLabels,
}: Project): Promise<Pick<Project, "matchedLabels" | "issueCounts">> {
  const matchedLabels = await getMatchedLabels(repoUrl);
  const labels = getIssueLabels({ issueLabels, matchedLabels });
  const count = (group: IssueGroup) =>
    labels[group].length > 0
      ? countOpenIssues(repoUrl, labels[group])
      : undefined;
  const [beginner, helpWanted] = await Promise.all([
    count("beginner"),
    count("helpWanted"),
  ]);
  return { matchedLabels, issueCounts: { beginner, helpWanted } };
}

/** The project with what GitHub says about it. Whatever GitHub doesn't give is left out. */
export async function withGitHubDetails(project: Project): Promise<Project> {
  const [details, issueDetails] = await Promise.all([
    getGitHubDetails(project.repoUrl),
    getIssueDetails(project),
  ]);
  return { ...project, ...details, ...issueDetails };
}
