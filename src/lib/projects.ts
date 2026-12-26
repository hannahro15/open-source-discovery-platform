import projectsData from "@/data/projects.json";
import { helpTypes, type HelpType } from "@/lib/listingRules";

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
}

// JSON imports type `helpTypes` as plain strings, so narrow them here.
// The site owner checks each listing's help types when adding it.
const allProjects = projectsData as Project[];

export function getProjects(
  items: readonly Project[] = allProjects,
): Project[] {
  return [...items].sort((a, b) => {
    const byDate = b.addedOn.localeCompare(a.addedOn);
    if (byDate !== 0) {
      return byDate;
    }
    return b.id - a.id;
  });
}

export type ProjectFilterValues = {
  language?: string;
  topic?: string;
  help?: HelpType;
  q?: string; // #36 compat
};

export function normalizeProjectFilters(
  input: Partial<Record<keyof ProjectFilterValues, string | undefined>>,
  availableLanguages: string[] = getProjectLanguages(),
  availableTopics: string[] = getProjectTopics(),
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
  const q = filters.q?.toLowerCase();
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
    if (q) {
      const haystack = [
        project.name,
        project.description,
        project.language ?? "",
        ...project.topics,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function getProjectLanguages(
  items: readonly Project[] = allProjects,
): string[] {
  return [
    ...new Set(
      items.map((p) => p.language).filter((v): v is string => Boolean(v)),
    ),
  ].sort((a, b) => a.localeCompare(b));
}

export function getProjectTopics(
  items: readonly Project[] = allProjects,
): string[] {
  return [...new Set(items.flatMap((p) => p.topics))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function getProjectBySlug(
  slug: string,
  items: readonly Project[] = allProjects,
): Project | undefined {
  return items.find((project) => project.slug === slug);
}

export function getProjectPath(project: Pick<Project, "slug">): string {
  return `/projects/${project.slug}`;
}

export function getRepoDetails(repoUrl: string): {
  owner: string;
  displayLabel: string;
} {
  try {
    const parsed = new URL(repoUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    const owner = segments[0] ?? "";
    const repo = (segments[1] ?? "").replace(/\.git$/i, "");

    if (owner && repo) {
      return {
        owner,
        displayLabel: `${parsed.hostname}/${owner}/${repo}`,
      };
    }

    return {
      owner,
      displayLabel: `${parsed.hostname}${parsed.pathname}`.replace(/\/+$/, ""),
    };
  } catch {
    return {
      owner: "",
      displayLabel: repoUrl.replace(/^https?:\/\//, ""),
    };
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
