import type { MetadataRoute } from "next";
import { getProjectPath, getProjects } from "@/lib/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/projects` },
    { url: `${siteUrl}/guidelines` },
    { url: `${siteUrl}/submit-project` },
    { url: `${siteUrl}/privacy` },
    ...getProjects().map((project) => ({
      url: `${siteUrl}${getProjectPath(project)}`,
      lastModified: project.addedOn,
    })),
  ];
}
