import projectsData from "@/data/projects.json";

export interface Project {
  id: number;
  name: string;
  repoUrl: string;
  description: string;
  addedOn: string;
}

export function getProjects(items: readonly Project[] = projectsData): Project[] {
  return [...items].sort((a, b) => {
    const byDate = b.addedOn.localeCompare(a.addedOn);
    if (byDate !== 0) {
      return byDate;
    }
    return b.id - a.id;
  });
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
