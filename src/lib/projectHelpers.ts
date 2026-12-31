// Components that run in the browser import from here, not from projects.ts,
// which would add the whole project list to the page's JavaScript.
import { helpTypeLabels, helpTypes, type HelpType } from "@/lib/listingRules";
import { siteUrl } from "@/lib/site";

export type { HelpType } from "@/lib/listingRules";

export const issueGroups = ["beginner", "helpWanted"] as const;

export type IssueGroup = (typeof issueGroups)[number];

type IssueLabels = Record<IssueGroup, readonly string[]>;

export interface Project {
  id: number;
  name: string;
  slug: string;
  repoUrl: string;
  description: string;
  addedOn: string;
  helpTypes: HelpType[];
  topics: string[];
  language?: string;
  frameworks?: string[];
  /** Labels to use for a group in place of the matched ones. */
  issueLabels?: Partial<IssueLabels>;
  licence?: string;
  lastUpdated?: string;
  /** The repository's own labels that belong to each group. */
  matchedLabels?: IssueLabels;
  /** How many open issues have any label of the group. */
  issueCounts?: Partial<Record<IssueGroup, number>>;
}

export type ProjectFilterValues = {
  language?: string;
  topic?: string;
  help?: HelpType;
  q?: string; // #36 compat
};

export function normalizeProjectFilters(
  input: Partial<Record<keyof ProjectFilterValues, string | undefined>>,
  availableLanguages: readonly string[],
  availableTopics: readonly string[],
): ProjectFilterValues {
  const language = input.language?.trim() || undefined;
  const topic = input.topic?.trim() || undefined;
  const q = input.q?.trim() || undefined;
  const help = helpTypes.includes(input.help as HelpType)
    ? (input.help as HelpType)
    : undefined;

  // Validate language and topic against available values (case-insensitive)
  // Use find() to return the actual casing from the available list
  const validLanguage = language
    ? availableLanguages.find((l) => l.toLowerCase() === language.toLowerCase())
    : undefined;
  const validTopic = topic
    ? availableTopics.find((t) => t.toLowerCase() === topic.toLowerCase())
    : undefined;

  return { language: validLanguage, topic: validTopic, help, q };
}

export function filterProjects(
  items: readonly Project[],
  filters: ProjectFilterValues,
): Project[] {
  const searchWords =
    filters.q?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  const filterLanguage = filters.language?.toLowerCase();
  const filterTopic = filters.topic?.toLowerCase();
  return items.filter((project) => {
    if (filterLanguage && project.language?.toLowerCase() !== filterLanguage)
      return false;
    if (
      filterTopic &&
      !project.topics.map((t) => t.toLowerCase()).includes(filterTopic)
    )
      return false;
    if (filters.help && !project.helpTypes.includes(filters.help)) return false;
    if (searchWords.length > 0) {
      const haystack = [
        project.name,
        project.description,
        project.language ?? "",
        ...(project.frameworks ?? []),
        getRepoDetails(project.repoUrl).owner,
        ...project.topics,
        ...project.helpTypes.map((type) => helpTypeLabels[type]),
      ]
        .join(" ")
        .toLowerCase();
      if (!searchWords.every((word) => haystack.includes(word))) return false;
    }
    return true;
  });
}

export function getProjectPath(project: Pick<Project, "slug">): string {
  return `/projects/${project.slug}`;
}

// Shared by the projects list and each project's own page, so both give
// search engines the same structured data for a project.
export function getProjectStructuredData(project: Project) {
  return {
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    codeRepository: project.repoUrl,
    url: `${siteUrl}${getProjectPath(project)}`,
    keywords: project.topics,
    ...(project.language ? { programmingLanguage: project.language } : {}),
  };
}

export function getRepoDetails(repoUrl: string): { owner: string } {
  try {
    const parsed = new URL(repoUrl);
    return { owner: parsed.pathname.split("/").find(Boolean) ?? "" };
  } catch {
    return { owner: "" };
  }
}

/** The default names are only for when GitHub didn't give the labels. */
export function getIssueLabels(
  project: Pick<Project, "issueLabels" | "matchedLabels">,
): IssueLabels {
  const { issueLabels, matchedLabels } = project;
  return {
    beginner: issueLabels?.beginner ??
      matchedLabels?.beginner ?? ["good first issue"],
    helpWanted: issueLabels?.helpWanted ??
      matchedLabels?.helpWanted ?? ["help wanted"],
  };
}

/** The search behind a link and its count: open issues with any of the labels. */
export function getIssueSearch(labels: readonly string[]): string {
  return `is:issue is:open label:${labels.map((label) => `"${label}"`).join(",")}`;
}

function getIssueLinkText(group: IssueGroup, count?: number): string {
  if (group === "helpWanted") {
    return count === undefined ? "Help wanted" : `${count} help wanted`;
  }
  if (count === undefined) {
    return "Good first issues";
  }
  return `${count} good first ${count === 1 ? "issue" : "issues"}`;
}

/** A link for each group, unless it has no labels or no open issues. */
export function getIssueLinks(
  project: Pick<
    Project,
    "repoUrl" | "issueLabels" | "matchedLabels" | "issueCounts"
  >,
): { group: IssueGroup; text: string; url: string }[] {
  const labels = getIssueLabels(project);
  return issueGroups.flatMap((group) => {
    const count = project.issueCounts?.[group];
    if (labels[group].length === 0 || count === 0) {
      return [];
    }
    const search = new URLSearchParams({ q: getIssueSearch(labels[group]) });
    return {
      group,
      text: getIssueLinkText(group, count),
      url: `${project.repoUrl}/issues?${search}`,
    };
  });
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
