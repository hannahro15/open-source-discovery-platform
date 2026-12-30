// Components that run in the browser import from here, not from projects.ts,
// which would add the whole project list to the page's JavaScript.
import { helpTypeLabels, helpTypes, type HelpType } from "@/lib/listingRules";
import { siteUrl } from "@/lib/site";

export type { HelpType } from "@/lib/listingRules";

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
  licence?: string;
  lastUpdated?: string;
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

export function getIssuesUrl(project: Pick<Project, "repoUrl">): string {
  return `${project.repoUrl.replace(/\/$/, "")}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`;
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
